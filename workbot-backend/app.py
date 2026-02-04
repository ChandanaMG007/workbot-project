from flask import Flask, request, jsonify
from flask_cors import CORS
import psycopg2
from psycopg2.extras import RealDictCursor

app = Flask(__name__)
CORS(app)

# ===== DATABASE CONNECTION =====
def get_db_connection():
    conn = psycopg2.connect(
        host="localhost",
        database="workbot_db",
        user="postgres",
        password="mgc81320"
    )
    return conn


@app.route("/")
def home():
    return "WorkBot backend running 🚀"


# ===== CHATBOT ROUTE =====
@app.route("/chat", methods=["POST"])
def chat():
    user_message = request.json.get("message")

    if "who is hr" in user_message.lower():
        conn = get_db_connection()
        cur = conn.cursor(cursor_factory=RealDictCursor)
        cur.execute("SELECT name FROM employees WHERE role='HR';")
        hr = cur.fetchone()
        cur.close()
        conn.close()

        if hr:
            reply = f"HR is {hr['name']}."
        else:
            reply = "No HR found in database."
    else:
        reply = f"You said: {user_message}"

    return {"reply": reply}


# ===== GET ALL TASKS (WITH DEADLINE + PRIORITY SORT) =====
@app.route("/get-tasks")
def get_tasks():
    try:
        conn = get_db_connection()
        cur = conn.cursor(cursor_factory=RealDictCursor)

        cur.execute("""
            SELECT id, title, priority, status, deadline
            FROM tasks
            ORDER BY
                CASE
                    WHEN priority = 'High' THEN 1
                    WHEN priority = 'Medium' THEN 2
                    WHEN priority = 'Low' THEN 3
                    ELSE 4
                END,
                id DESC
        """)

        tasks = cur.fetchall()
        cur.close()
        conn.close()

        return {"status": "success", "tasks": tasks}

    except Exception as e:
        return {"status": "error", "message": str(e)}, 500


# ===== ADD TASK =====
@app.route("/add-task", methods=["POST"])
def add_task():
    data = request.json
    title = data.get("title")
    priority = data.get("priority")
    deadline = data.get("deadline")

    if not title or not priority or not deadline:
        return {"status": "error", "message": "Missing fields"}, 400

    try:
        conn = get_db_connection()
        cur = conn.cursor()
        cur.execute(
            "INSERT INTO tasks (title, priority, deadline, status) VALUES (%s, %s, %s, 'pending')",
            (title, priority, deadline)
        )
        conn.commit()
        cur.close()
        conn.close()
        return {"status": "success", "message": "Task added successfully"}

    except Exception as e:
        return {"status": "error", "message": str(e)}, 500


# ===== UPDATE TASK STATUS =====
@app.route("/update-task", methods=["POST"])
def update_task():
    data = request.json
    id = data.get("id")
    status = data.get("status")

    try:
        conn = get_db_connection()
        cur = conn.cursor()
        cur.execute("UPDATE tasks SET status=%s WHERE id=%s", (status, id))
        conn.commit()
        cur.close()
        conn.close()
        return {"status": "success"}

    except Exception as e:
        return {"status": "error", "message": str(e)}, 500


# ===== DELETE TASK =====
@app.route("/delete-task", methods=["POST"])
def delete_task():
    data = request.json
    id = data.get("id")

    try:
        conn = get_db_connection()
        cur = conn.cursor()
        cur.execute("DELETE FROM tasks WHERE id=%s", (id,))
        conn.commit()
        cur.close()
        conn.close()
        return {"status": "success"}

    except Exception as e:
        return {"status": "error", "message": str(e)}, 500


# ===== CLEAR COMPLETED TASKS =====
@app.route("/clear-completed", methods=["POST"])
def clear_completed():
    data = request.json
    ids = tuple(data.get("ids", []))

    if not ids:
        return {"status": "success"}

    try:
        conn = get_db_connection()
        cur = conn.cursor()
        cur.execute("DELETE FROM tasks WHERE id IN %s", (ids,))
        conn.commit()
        cur.close()
        conn.close()
        return {"status": "success"}

    except Exception as e:
        return {"status": "error", "message": str(e)}, 500


# ===== MAIN =====
if __name__ == "__main__":
    app.run(debug=True)
