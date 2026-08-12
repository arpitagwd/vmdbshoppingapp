from flask import Flask, render_template, request, redirect, url_for
import mysql.connector
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)

DB_CONFIG = {
    "host": os.getenv("DB_HOST", "127.0.0.1"),
    "port": int(os.getenv("DB_PORT", 3306)),
    "user": os.getenv("DB_USER", "root"),
    "password": os.getenv("DB_PASSWORD", "arpita2513"),
    "database": os.getenv("DB_NAME", "shopping_db")
}


def get_db_connection():
    return mysql.connector.connect(**DB_CONFIG)


@app.route("/")
def index():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("""
        SELECT *
        FROM shopping_items
        ORDER BY created_at DESC
    """)

    items = cursor.fetchall()

    cursor.close()
    conn.close()

    return render_template("index.html", items=items)


@app.route("/add", methods=["POST"])
def add_item():

    item_name = request.form["item_name"]
    quantity = request.form["quantity"]
    category = request.form["category"]

    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("""
        INSERT INTO shopping_items
        (item_name, quantity, category)
        VALUES (%s, %s, %s)
    """, (item_name, quantity, category))

    conn.commit()

    cursor.close()
    conn.close()

    return redirect(url_for("index"))


@app.route("/toggle/<int:item_id>")
def toggle_item(item_id):

    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("""
        UPDATE shopping_items
        SET purchased = NOT purchased
        WHERE id = %s
    """, (item_id,))

    conn.commit()

    cursor.close()
    conn.close()

    return redirect(url_for("index"))


@app.route("/delete/<int:item_id>")
def delete_item(item_id):

    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("""
        DELETE FROM shopping_items
        WHERE id = %s
    """, (item_id,))

    conn.commit()

    cursor.close()
    conn.close()

    return redirect(url_for("index"))


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)