from flask import Flask, render_template, request
import PyPDF2

app = Flask(__name__)

# -------- READ PDF --------
pdf_path = "book.pdf"
pdf_reader = PyPDF2.PdfReader(open(pdf_path, "rb"))

pages_text = []

for i, page in enumerate(pdf_reader.pages):
    text = page.extract_text()
    if text:
        pages_text.append((i + 1, text.lower()))

# -------- SEARCH FUNCTION --------
def search_answer(question):
    words = question.lower().split()

    best_page = None
    best_score = 0
    best_text = ""

    for page_no, content in pages_text:
        score = 0

        for word in words:
            score += content.count(word)

        if score > best_score:
            best_score = score
            best_page = page_no
            best_text = content

    if best_page:
        return best_text, best_page   # clean answer
    else:
        return "Answer not found in book.", None


# -------- ROUTES --------
@app.route("/")
def home():
    return render_template("welcome.html")

@app.route("/index")
def index():
    return render_template("index.html")

@app.route("/about")
def about():
    return render_template("about.html")

@app.route("/ask", methods=["POST"])
def ask():
    question = request.form.get("question", "")
    answer, page = search_answer(question)
    return render_template("index.html", answer=answer, page=page, question=question)

# -------- RUN --------
if __name__ == "__main__":
    app.run(debug=True)
