import http.server
import socketserver
import webbrowser
import threading
import os
import tkinter as tk

PORT = 5500
DIR = os.path.dirname(os.path.abspath(__file__))
INDEX = os.path.join(DIR, "index.html")

def run_server():
    os.chdir(DIR)
    handler = http.server.SimpleHTTPRequestHandler
    with socketserver.TCPServer(("", PORT), handler) as httpd:
        print("🔴 サーバーモード: 起動中...")
        httpd.serve_forever()

def launch(mode):
    if mode == "server":
        threading.Thread(target=run_server, daemon=True).start()
        webbrowser.open(f"http://localhost:{PORT}/")
    else:
        url = "file://" + INDEX.replace("\\", "/")
        webbrowser.open(url)

# 🟦 GUI（かわいいランチャー）
root = tk.Tk()
root.title("ゲームランチャー")
root.geometry("300x200")

label = tk.Label(root, text="どっちで開く？", font=("Meiryo", 14))
label.pack(pady=20)

btn1 = tk.Button(root, text="🌐 サーバーで開く（拡張機能OK）",
                 command=lambda: launch("server"), width=25)
btn1.pack(pady=5)

btn2 = tk.Button(root, text="📄 ローカルで開く（file://）",
                 command=lambda: launch("local"), width=25)
btn2.pack(pady=5)

root.mainloop()
