from __future__ import annotations

import csv
from pathlib import Path
from typing import Any, Iterable

from flask import Flask, jsonify, request
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from sqlalchemy import func

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
DB_PATH = BASE_DIR / "instance" / "book_catalog.db"
BATCH_SIZE = 5000

app = Flask(__name__)
app.config["SQLALCHEMY_DATABASE_URI"] = f"sqlite:///{DB_PATH}"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False
CORS(app)

db = SQLAlchemy(app)


class Book(db.Model):
    __tablename__ = "book"

    book_id = db.Column(db.Integer, primary_key=True)
    goodreads_book_id = db.Column(db.Integer, unique=True, nullable=False)
    isbn = db.Column(db.String(32), nullable=False)
    title = db.Column(db.String(255), nullable=False)
    publication_year = db.Column(db.Integer, nullable=False)
    average_rating = db.Column(db.Float, nullable=False)


class Author(db.Model):
    __tablename__ = "author"

    author_id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(255), nullable=False, unique=True)


class BookAuthor(db.Model):
    __tablename__ = "book_author"

    book_id = db.Column(db.Integer, db.ForeignKey("book.book_id"), primary_key=True)
    author_id = db.Column(db.Integer, db.ForeignKey("author.author_id"), primary_key=True)


class User(db.Model):
    __tablename__ = "user"

    user_id = db.Column(db.Integer, primary_key=True)


class Rating(db.Model):
    __tablename__ = "rating"

    user_id = db.Column(db.Integer, db.ForeignKey("user.user_id"), primary_key=True)
    book_id = db.Column(db.Integer, db.ForeignKey("book.book_id"), primary_key=True)
    rating = db.Column(db.Integer, nullable=False)


class Tag(db.Model):
    __tablename__ = "tag"

    tag_id = db.Column(db.Integer, primary_key=True)
    tag_name = db.Column(db.String(80), nullable=False, unique=True)


class BookTag(db.Model):
    __tablename__ = "book_tag"

    goodreads_book_id = db.Column(db.Integer, db.ForeignKey("book.goodreads_book_id"), primary_key=True)
    tag_id = db.Column(db.Integer, db.ForeignKey("tag.tag_id"), primary_key=True)
    count = db.Column(db.Integer, nullable=False, default=0)


class QuizQuestion(db.Model):
    __tablename__ = "quiz_question"

    id = db.Column(db.Integer, primary_key=True)
    type = db.Column(db.String(1), nullable=False)  # M — сопоставление, S — сортировка, O — один ответ, C — несколько ответов
    title = db.Column(db.String(255), nullable=False)


class QuizTask(db.Model):
    __tablename__ = "quiz_task"

    id = db.Column(db.Integer, primary_key=True)
    quiz_id = db.Column(db.Integer, db.ForeignKey("quiz_question.id"), nullable=False)
    question = db.Column(db.String(255), nullable=False)
    answer = db.Column(db.String(255), nullable=False)


class QuizOption(db.Model):
    __tablename__ = "quiz_option"

    id = db.Column(db.Integer, primary_key=True)
    quiz_id = db.Column(db.Integer, db.ForeignKey("quiz_question.id"), nullable=False)
    value = db.Column(db.String(80), nullable=False)
    label = db.Column(db.String(255), nullable=False)
    is_correct = db.Column(db.Boolean, nullable=False, default=False)


def iter_csv(name: str) -> Iterable[dict[str, str]]:
    with (DATA_DIR / name).open("r", encoding="utf-8-sig", newline="") as file:
        yield from csv.DictReader(file)


def read_csv(name: str) -> list[dict[str, str]]:
    return list(iter_csv(name))


def to_int(value: str | None, default: int = 0) -> int:
    if value in (None, ""):
        return default
    return int(float(value))


def to_float(value: str | None, default: float = 0) -> float:
    if value in (None, ""):
        return default
    return float(value)


def bulk_insert(model: type[db.Model], rows: Iterable[dict[str, Any]]) -> None:
    batch: list[dict[str, Any]] = []

    for row in rows:
        batch.append(row)
        if len(batch) >= BATCH_SIZE:
            db.session.bulk_insert_mappings(model, batch)
            batch.clear()

    if batch:
        db.session.bulk_insert_mappings(model, batch)


def count_csv_rows(name: str) -> int:
    with (DATA_DIR / name).open("r", encoding="utf-8-sig", newline="") as file:
        next(file, None)
        return sum(1 for _ in file)


def seed_books() -> None:
    bulk_insert(Book, (
        {
            "book_id": to_int(row["book_id"]),
            "goodreads_book_id": to_int(row["goodreads_book_id"]),
            "isbn": row["isbn"],
            "title": row["title"],
            "publication_year": to_int(row["publication_year"]),
            "average_rating": to_float(row["average_rating"]),
        }
        for row in iter_csv("books.csv")
    ))
    bulk_insert(Author, (
        {"author_id": to_int(row["author_id"]), "name": row["name"]}
        for row in iter_csv("authors.csv")
    ))
    bulk_insert(User, (
        {"user_id": to_int(row["user_id"])}
        for row in iter_csv("users.csv")
    ))
    bulk_insert(Tag, (
        {"tag_id": to_int(row["tag_id"]), "tag_name": row["tag_name"]}
        for row in iter_csv("tags.csv")
    ))
    db.session.commit()

    bulk_insert(BookAuthor, (
        {"book_id": to_int(row["book_id"]), "author_id": to_int(row["author_id"])}
        for row in iter_csv("book_author.csv")
    ))
    bulk_insert(BookTag, (
        {
            "goodreads_book_id": to_int(row["goodreads_book_id"]),
            "tag_id": to_int(row["tag_id"]),
            "count": to_int(row["count"]),
        }
        for row in iter_csv("book_tags.csv")
    ))
    bulk_insert(Rating, (
        {
            "user_id": to_int(row["user_id"]),
            "book_id": to_int(row["book_id"]),
            "rating": to_int(row["rating"]),
        }
        for row in iter_csv("ratings.csv")
    ))


def seed_quiz() -> None:
    quizzes: list[dict[str, Any]] = [
        {
            "id": 1,
            "type": "M",
            "title": "Сопоставьте книгу и автора.",
            "tasks": [
                ("1984", "Джордж Оруэлл"),
                ("Дюна", "Фрэнк Герберт"),
                ("Хоббит", "Дж. Р. Р. Толкин"),
                ("Гордость и предубеждение", "Джейн Остин"),
            ],
        },
        {
            "id": 2,
            "type": "M",
            "title": "Сопоставьте книгу и жанровый тег.",
            "tasks": [
                ("Властелин колец", "fantasy"),
                ("Sapiens. Краткая история человечества", "non-fiction"),
                ("Убить пересмешника", "classic"),
                ("1984", "dystopia"),
            ],
        },
        {
            "id": 3,
            "type": "S",
            "title": "Расположите книги по году публикации от более ранней к более поздней.",
            "tasks": [
                ("Гордость и предубеждение", "1"),
                ("Джейн Эйр", "2"),
                ("Великий Гэтсби", "3"),
                ("1984", "4"),
                ("Дюна", "5"),
            ],
        },
        {
            "id": 4,
            "type": "O",
            "title": "Какая таблица хранит пользовательские оценки книг?",
            "options": [
                ("book", "Book", False),
                ("rating", "Rating", True),
                ("tag", "Tag", False),
                ("book_author", "Book_Author", False),
            ],
        },
        {
            "id": 5,
            "type": "O",
            "title": "Какая таблица связывает книги и авторов отношением многие-ко-многим?",
            "options": [
                ("book_tag", "Book_Tag", False),
                ("rating", "Rating", False),
                ("book_author", "Book_Author", True),
                ("user", "User", False),
            ],
        },
        {
            "id": 6,
            "type": "C",
            "title": "Выберите поля, которые относятся к таблице Book.",
            "options": [
                ("book_id", "book_id", True),
                ("isbn", "isbn", True),
                ("average_rating", "average_rating", True),
                ("tag_name", "tag_name", False),
                ("rating", "rating пользователя", False),
            ],
        },
        {
            "id": 7,
            "type": "C",
            "title": "Выберите справочные или связующие таблицы предметной области.",
            "options": [
                ("tag", "Tag", True),
                ("author", "Author", True),
                ("book_tag", "Book_Tag", True),
                ("book_author", "Book_Author", True),
                ("book", "Book", False),
            ],
        },
    ]

    for quiz in quizzes:
        db.session.add(QuizQuestion(id=quiz["id"], type=quiz["type"], title=quiz["title"]))
        for question, answer in quiz.get("tasks", []):
            db.session.add(QuizTask(quiz_id=quiz["id"], question=question, answer=answer))
        for value, label, is_correct in quiz.get("options", []):
            db.session.add(QuizOption(quiz_id=quiz["id"], value=value, label=label, is_correct=is_correct))


def ensure_database() -> None:
    DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    db.create_all()
    if Book.query.count() != count_csv_rows("books.csv"):
        db.drop_all()
        db.create_all()
        seed_books()
    if QuizQuestion.query.count() == 0:
        seed_quiz()
    db.session.commit()


def chunked(values: list[int], size: int = 800) -> Iterable[list[int]]:
    for index in range(0, len(values), size):
        yield values[index:index + size]


def collect_book_context(books: list[Book]) -> dict[str, Any]:
    book_ids = [book.book_id for book in books]
    goodreads_ids = [book.goodreads_book_id for book in books]
    authors: dict[int, list[str]] = {}
    ratings: dict[int, tuple[float | None, int]] = {}
    tags: dict[int, str] = {}

    for part in chunked(book_ids):
        rows = db.session.query(BookAuthor.book_id, Author.name)\
            .join(Author, Author.author_id == BookAuthor.author_id)\
            .filter(BookAuthor.book_id.in_(part))\
            .order_by(Author.name).all()
        for book_id, name in rows:
            authors.setdefault(book_id, []).append(name)

        rating_rows = db.session.query(
            Rating.book_id,
            func.avg(Rating.rating),
            func.count(Rating.user_id),
        ).filter(Rating.book_id.in_(part)).group_by(Rating.book_id).all()
        for book_id, average, count in rating_rows:
            ratings[book_id] = (float(average) if average is not None else None, int(count))

    for part in chunked(goodreads_ids):
        tag_rows = db.session.query(BookTag.goodreads_book_id, Tag.tag_name, BookTag.count)\
            .join(Tag, Tag.tag_id == BookTag.tag_id)\
            .filter(BookTag.goodreads_book_id.in_(part))\
            .order_by(BookTag.goodreads_book_id, BookTag.count.desc()).all()
        for goodreads_book_id, tag_name, _count in tag_rows:
            tags.setdefault(goodreads_book_id, tag_name)

    return {"authors": authors, "ratings": ratings, "tags": tags}


def get_author_names(book_id: int) -> list[str]:
    return [row[0] for row in db.session.query(Author.name)
            .join(BookAuthor, Author.author_id == BookAuthor.author_id)
            .filter(BookAuthor.book_id == book_id)
            .order_by(Author.name).all()]


def get_primary_tag(book: Book) -> str:
    row = db.session.query(Tag.tag_name)
    row = row.join(BookTag, Tag.tag_id == BookTag.tag_id)
    row = row.filter(BookTag.goodreads_book_id == book.goodreads_book_id)
    row = row.order_by(BookTag.count.desc()).first()
    return row[0] if row else ""


def serialize_book(book: Book, context: dict[str, Any] | None = None) -> dict[str, Any]:
    if context:
        authors = context["authors"].get(book.book_id, [])
        user_rating_avg, ratings_count = context["ratings"].get(book.book_id, (None, 0))
        tag = context["tags"].get(book.goodreads_book_id, "")
    else:
        user_rating_avg = db.session.query(func.avg(Rating.rating)).filter(Rating.book_id == book.book_id).scalar()
        ratings_count = db.session.query(func.count(Rating.user_id)).filter(Rating.book_id == book.book_id).scalar() or 0
        authors = get_author_names(book.book_id)
        tag = get_primary_tag(book)
    return {
        "id": book.book_id,
        "book_id": book.book_id,
        "goodreads_book_id": book.goodreads_book_id,
        "isbn": book.isbn,
        "title": book.title,
        "authors": ", ".join(authors),
        "publication_year": book.publication_year,
        "average_rating": round(float(book.average_rating), 2),
        "user_rating_average": round(float(user_rating_avg), 2) if user_rating_avg is not None else None,
        "ratings_count": int(ratings_count),
        "tag": tag,
        "image_code": f"book{book.book_id}",
        "description": [
            f"Книга «{book.title}» хранится в основной таблице Book. Сведения об авторе берутся через связующую таблицу Book_Author, а тег — через Book_Tag.",
            f"Год публикации: {book.publication_year}. Средний рейтинг из набора данных: {book.average_rating}. Жанровый тег: {tag or 'не указан'}.",
        ],
    }


def get_or_create_author(name: str) -> Author:
    normalized = name.strip()
    author = Author.query.filter(func.lower(Author.name) == normalized.lower()).first()
    if author:
        return author
    max_id = db.session.query(func.max(Author.author_id)).scalar() or 0
    author = Author(author_id=max_id + 1, name=normalized)
    db.session.add(author)
    db.session.flush()
    return author


def get_or_create_tag(name: str) -> Tag:
    normalized = name.strip()
    tag = Tag.query.filter(func.lower(Tag.tag_name) == normalized.lower()).first()
    if tag:
        return tag
    max_id = db.session.query(func.max(Tag.tag_id)).scalar() or 0
    tag = Tag(tag_id=max_id + 1, tag_name=normalized)
    db.session.add(tag)
    db.session.flush()
    return tag


def apply_book_links(book: Book, author_name: str, tag_name: str) -> None:
    BookAuthor.query.filter_by(book_id=book.book_id).delete()
    BookTag.query.filter_by(goodreads_book_id=book.goodreads_book_id).delete()

    if author_name.strip():
        author = get_or_create_author(author_name)
        db.session.add(BookAuthor(book_id=book.book_id, author_id=author.author_id))

    if tag_name.strip():
        tag = get_or_create_tag(tag_name)
        db.session.add(BookTag(goodreads_book_id=book.goodreads_book_id, tag_id=tag.tag_id, count=1))


@app.get("/api/health")
def health() -> Any:
    return jsonify({"status": "ok"})


@app.get("/api/books")
def list_books() -> Any:
    limit = request.args.get("limit", type=int)
    query = Book.query.order_by(Book.book_id)
    if limit:
        query = query.limit(max(1, min(limit, 1000)))
    books = query.all()
    context = collect_book_context(books)
    return jsonify([serialize_book(book, context) for book in books])


@app.get("/api/books/<int:book_id>")
def get_book(book_id: int) -> Any:
    book = Book.query.get_or_404(book_id)
    return jsonify(serialize_book(book))


@app.post("/api/books")
def create_book() -> Any:
    data = request.get_json(force=True)
    max_book_id = db.session.query(func.max(Book.book_id)).scalar() or 0
    max_goodreads = db.session.query(func.max(Book.goodreads_book_id)).scalar() or 100000
    book = Book(
        book_id=max_book_id + 1,
        goodreads_book_id=int(data.get("goodreads_book_id") or max_goodreads + 1),
        isbn=str(data.get("isbn") or ""),
        title=str(data.get("title") or "Новая книга"),
        publication_year=int(data.get("publication_year") or 2000),
        average_rating=float(data.get("average_rating") or 0),
    )
    db.session.add(book)
    db.session.flush()
    apply_book_links(book, str(data.get("authors") or ""), str(data.get("tag") or ""))
    db.session.commit()
    return jsonify(serialize_book(book)), 201


@app.put("/api/books/<int:book_id>")
def update_book(book_id: int) -> Any:
    book = Book.query.get_or_404(book_id)
    data = request.get_json(force=True)
    old_goodreads_id = book.goodreads_book_id

    book.title = str(data.get("title", book.title))
    book.isbn = str(data.get("isbn", book.isbn))
    book.publication_year = int(data.get("publication_year", book.publication_year))
    book.average_rating = float(data.get("average_rating", book.average_rating))
    book.goodreads_book_id = int(data.get("goodreads_book_id", book.goodreads_book_id))

    if old_goodreads_id != book.goodreads_book_id:
        BookTag.query.filter_by(goodreads_book_id=old_goodreads_id).delete()
    apply_book_links(book, str(data.get("authors") or ""), str(data.get("tag") or ""))
    db.session.commit()
    return jsonify(serialize_book(book))


@app.delete("/api/books/<int:book_id>")
def delete_book(book_id: int) -> Any:
    book = Book.query.get_or_404(book_id)
    BookAuthor.query.filter_by(book_id=book.book_id).delete()
    Rating.query.filter_by(book_id=book.book_id).delete()
    BookTag.query.filter_by(goodreads_book_id=book.goodreads_book_id).delete()
    db.session.delete(book)
    db.session.commit()
    return jsonify({"deleted": True})


@app.get("/api/grouped")
def grouped_data() -> Any:
    group_by = request.args.get("by", "tag")
    top_limit = request.args.get("limit", 30, type=int)
    if group_by == "author":
        rows = db.session.query(
            Author.name.label("group"),
            func.count(Book.book_id).label("count"),
            func.min(Book.average_rating).label("min_rating"),
            func.max(Book.average_rating).label("max_rating"),
            func.avg(Book.average_rating).label("avg_rating"),
        ).join(BookAuthor, Author.author_id == BookAuthor.author_id)\
         .join(Book, Book.book_id == BookAuthor.book_id)\
         .group_by(Author.name)\
         .order_by(func.count(Book.book_id).desc(), Author.name)\
         .limit(max(1, min(top_limit, 100))).all()
    elif group_by == "year":
        rows = db.session.query(
            Book.publication_year.label("group"),
            func.count(Book.book_id).label("count"),
            func.min(Book.average_rating).label("min_rating"),
            func.max(Book.average_rating).label("max_rating"),
            func.avg(Book.average_rating).label("avg_rating"),
        ).group_by(Book.publication_year).order_by(Book.publication_year).all()
    else:
        rows = db.session.query(
            Tag.tag_name.label("group"),
            func.count(Book.book_id).label("count"),
            func.min(Book.average_rating).label("min_rating"),
            func.max(Book.average_rating).label("max_rating"),
            func.avg(Book.average_rating).label("avg_rating"),
        ).join(BookTag, Tag.tag_id == BookTag.tag_id)\
         .join(Book, Book.goodreads_book_id == BookTag.goodreads_book_id)\
         .group_by(Tag.tag_name)\
         .order_by(func.count(Book.book_id).desc(), Tag.tag_name)\
         .limit(max(1, min(top_limit, 100))).all()

    return jsonify([
        {
            "id": index + 1,
            "group": str(row.group),
            "count": int(row.count),
            "min_rating": round(float(row.min_rating), 2),
            "max_rating": round(float(row.max_rating), 2),
            "avg_rating": round(float(row.avg_rating), 2),
        }
        for index, row in enumerate(rows)
    ])


@app.get("/api/quiz")
def get_quiz() -> Any:
    items = []
    for question in QuizQuestion.query.order_by(QuizQuestion.id).all():
        tasks = QuizTask.query.filter_by(quiz_id=question.id).order_by(QuizTask.id).all()
        options = QuizOption.query.filter_by(quiz_id=question.id).order_by(QuizOption.id).all()
        item: dict[str, Any] = {
            "id": question.id,
            "type": question.type,
            "title": question.title,
            "tasks": [{"question": task.question, "answer": task.answer} for task in tasks],
            "options": [{"value": option.value, "label": option.label} for option in options],
            "correct": [option.value for option in options if option.is_correct],
        }
        items.append(item)
    return jsonify(items)


with app.app_context():
    ensure_database()


if __name__ == "__main__":
    app.run(debug=True, port=5000)
