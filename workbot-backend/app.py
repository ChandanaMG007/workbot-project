from flask import Flask, request, jsonify
from flask_cors import CORS
import psycopg2
from psycopg2.extras import RealDictCursor
from datetime import datetime

app = Flask(__name__)
CORS(app)

# ===== DATABASE CONNECTION =====
def get_db_connection():
    return psycopg2.connect(
        host="localhost",
        database="workbot_db",
        user="postgres",
        password="mgc81320"
    )

# ===== HOME (API CHECK) =====
@app.route("/")
def home():
    return jsonify({"status": "ok", "message": "WorkBot backend running 🚀"})


# ================= LOGIN =================
@app.route("/login", methods=["POST"])
def login():
    data = request.json
    email = data.get("email")
    password = data.get("password")

    if not email or not password:
        return {"status": "error", "message": "Missing credentials"}, 400

    try:
        conn = get_db_connection()
        cur = conn.cursor(cursor_factory=RealDictCursor)

        cur.execute(
            "SELECT id, name, email, role FROM employees WHERE email=%s AND password=%s",
            (email, password)
        )

        user = cur.fetchone()
        cur.close()
        conn.close()

        if user:
            return {
                "status": "success",
                "user": {
                    "id": user["id"],
                    "name": user["name"],
                    "email": user["email"],
                    "role": user["role"]
                }
            }
        else:
            return {"status": "error", "message": "Invalid email or password"}, 401

    except Exception as e:
        return {"status": "error", "message": str(e)}, 500


# ================= DASHBOARD =================
@app.route("/dashboard-data/<int:user_id>")
def dashboard_data(user_id):
    try:
        conn = get_db_connection()
        cur = conn.cursor(cursor_factory=RealDictCursor)

        # Role
        cur.execute("SELECT role FROM employees WHERE id=%s", (user_id,))
        user = cur.fetchone()
        role = user["role"] if user else "employee"

        # Pending Tasks
        cur.execute(
            "SELECT COUNT(*) AS count FROM tasks WHERE LOWER(status) = 'pending'"
        )
        pending_tasks = cur.fetchone()["count"]

        # Upcoming Meeting
        cur.execute("""
            SELECT title, meeting_date, meeting_time
            FROM meetings
            WHERE meeting_date >= CURRENT_DATE
            ORDER BY meeting_date, meeting_time
            LIMIT 1
        """)
        meeting = cur.fetchone()

        upcoming_meeting = "No upcoming meetings"
        if meeting:
            upcoming_meeting = (
                f"{meeting['title']} · "
                f"{meeting['meeting_date'].strftime('%d %b')} "
                f"{meeting['meeting_time'].strftime('%I:%M %p')}"
            )

        cur.close()
        conn.close()

        return jsonify({
            "status": "success",
            "role": role,
            "pending_tasks": pending_tasks,
            "upcoming_meeting": upcoming_meeting
        })

    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500


# ================= CHATBOT =================
@app.route("/chat", methods=["POST"])
def chat():
    import re

    raw_message = request.json.get("message", "")
    user_message = re.sub(r"[^a-zA-Z\s]", "", raw_message.lower())

    reply = "Sorry, I didn’t understand that."

    try:
        conn = get_db_connection()
        cur = conn.cursor(cursor_factory=RealDictCursor)

        # HR information
        if "hr" in user_message:
            cur.execute("SELECT name, email FROM employees WHERE role ILIKE 'hr'")
            hr = cur.fetchone()

            if hr:
                reply = f"Our HR is {hr['name']} ({hr['email']})."
            else:
                reply = "No HR found."

        # Employee count
        elif "how many" in user_message and "employee" in user_message:
            cur.execute("SELECT COUNT(*) AS count FROM employees")
            result = cur.fetchone()
            reply = f"There are {result['count']} employees."

        # List employees
        elif "list" in user_message and "employee" in user_message:
            cur.execute("SELECT name, role FROM employees")
            emps = cur.fetchall()

            if emps:
                reply = ", ".join(
                    [f"{e['name']} ({e['role']})" for e in emps]
                )
            else:
                reply = "No employees found."

        # Meeting schedule
        elif "meeting" in user_message:
            cur.execute("""
                SELECT title, meeting_date, meeting_time
                FROM meetings
                ORDER BY meeting_date
            """)
            meetings = cur.fetchall()

            if meetings:
                meeting_list = [
                    f"{m['title']} on {m['meeting_date']} at {m['meeting_time']}"
                    for m in meetings
                ]
                reply = "Upcoming meetings: " + ", ".join(meeting_list)
            else:
                reply = "No meetings scheduled."

        elif "leave" in user_message:
            reply = "Employees are entitled to 20 annual leaves, 10 sick leaves, and 5 casual leaves per year."

        elif "payroll" in user_message or "salary" in user_message:
            reply = "Payroll is processed on the last working day of every month."

        elif "company" in user_message or "about company" in user_message:
            reply = "Our company is WorkBot Solutions, focused on improving workplace communication using AI-powered assistants."

        elif "office" in user_message or "location" in user_message:
            reply = "Our main office is located in Chennai, India."

        elif "working hour" in user_message or "office time" in user_message:
            reply = "Our working hours are Monday to Friday, 9 AM to 6 PM."

        cur.close()
        conn.close()

    except Exception as e:
        print(e)
        reply = "Server error while processing your request."

    return jsonify({"reply": reply})


# ================= TASKS =================
@app.route("/get-tasks")
def get_tasks():
    try:
        conn = get_db_connection()
        cur = conn.cursor(cursor_factory=RealDictCursor)

        cur.execute("""
            SELECT id, title, priority, status, deadline
            FROM tasks
            ORDER BY
                CASE priority
                    WHEN 'High' THEN 1
                    WHEN 'Medium' THEN 2
                    WHEN 'Low' THEN 3
                    ELSE 4
                END, id DESC
        """)

        tasks = cur.fetchall()
        cur.close()
        conn.close()
        return jsonify({"status": "success", "tasks": tasks})

    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500


@app.route("/add-task", methods=["POST"])
def add_task():
    data = request.json
    try:
        conn = get_db_connection()
        cur = conn.cursor()

        cur.execute(
            "INSERT INTO tasks (title, priority, deadline, status) VALUES (%s,%s,%s,'pending')",
            (data["title"], data["priority"], data["deadline"])
        )

        conn.commit()
        cur.close()
        conn.close()
        return jsonify({"status": "success"})

    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500


@app.route("/update-task", methods=["POST"])
def update_task():
    data = request.json
    try:
        conn = get_db_connection()
        cur = conn.cursor()

        cur.execute("UPDATE tasks SET status=%s WHERE id=%s",
                    (data["status"], data["id"]))

        conn.commit()
        cur.close()
        conn.close()
        return jsonify({"status": "success"})

    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500


@app.route("/delete-task", methods=["POST"])
def delete_task():
    try:
        conn = get_db_connection()
        cur = conn.cursor()

        cur.execute("DELETE FROM tasks WHERE id=%s",
                    (request.json["id"],))

        conn.commit()
        cur.close()
        conn.close()
        return jsonify({"status": "success"})

    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500


# ================= MEETINGS =================
@app.route("/get-meetings")
def get_meetings():
    try:
        conn = get_db_connection()
        cur = conn.cursor(cursor_factory=RealDictCursor)

        cur.execute(
            "SELECT * FROM meetings ORDER BY meeting_date, meeting_time"
        )

        rows = cur.fetchall()
        cur.close()
        conn.close()

        meetings = []
        for r in rows:
            meetings.append({
                "id": r["id"],
                "title": r["title"],
                "date": r["meeting_date"].strftime("%d %b %Y"),
                "time": r["meeting_time"].strftime("%I:%M %p")
            })

        return jsonify({"status": "success", "meetings": meetings})

    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500


@app.route("/add-meeting", methods=["POST"])
def add_meeting():
    data = request.json
    try:
        conn = get_db_connection()
        cur = conn.cursor()

        cur.execute(
            "INSERT INTO meetings (title, meeting_date, meeting_time) VALUES (%s,%s,%s)",
            (data["title"], data["date"], data["time"])
        )

        conn.commit()
        cur.close()
        conn.close()

        return jsonify({"status": "success"})

    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500


@app.route("/delete-meeting/<int:id>", methods=["DELETE"])
def delete_meeting(id):
    try:
        conn = get_db_connection()
        cur = conn.cursor()

        cur.execute("DELETE FROM meetings WHERE id=%s", (id,))
        conn.commit()

        cur.close()
        conn.close()
        return jsonify({"status": "success"})

    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500


# ================= MAIN =================
if __name__ == "__main__":
    app.run(debug=True)