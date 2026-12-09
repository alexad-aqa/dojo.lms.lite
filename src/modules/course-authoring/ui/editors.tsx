import Link from "next/link";
import { RemoteForm, UploadForm } from "@/components/ui/remote-form";
import type { Course, Chapter, Exercise } from "../types";
export function CourseForm({ course }: { course?: Course }) {
  return (
    <RemoteForm
      url={"/api/courses" + (course ? "/" + course.id : "")}
      method={course ? "PATCH" : "POST"}
      label={course ? "Зберегти курс" : "Створити курс"}
      redirect={course ? undefined : "/admin/courses/:id"}
      booleanFields={["published"]}
      testId="course-form-submit"
    >
      <label>
        Назва курсу
        <input
          name="title"
          data-testid="course-form-title"
          required
          minLength={2}
          maxLength={180}
          defaultValue={course?.title}
        />
      </label>
      <label>
        Опис курсу (Markdown)
        <textarea
          name="description"
          data-testid="course-form-description"
          maxLength={10000}
          defaultValue={course?.description}
        />
      </label>
      <label>
        Категорія
        <input
          name="category"
          data-testid="course-form-category"
          maxLength={80}
          defaultValue={course?.category}
        />
      </label>
      <label className="check">
        <input
          type="checkbox"
          name="published"
          data-testid="course-form-published"
          defaultChecked={!!course?.published}
        />
        Опубліковано
      </label>
    </RemoteForm>
  );
}
export function ChapterForm({
  courseId,
  chapter,
}: {
  courseId: string;
  chapter?: Chapter;
}) {
  return (
    <RemoteForm
      url={
        "/api/courses/" +
        courseId +
        "/chapters" +
        (chapter ? "/" + chapter.id : "")
      }
      method={chapter ? "PATCH" : "POST"}
      label={chapter ? "Зберегти розділ" : "Створити розділ"}
      redirect={
        chapter ? undefined : "/admin/courses/" + courseId + "/chapters/:id"
      }
      booleanFields={["published"]}
      testId="chapter-form-submit"
    >
      <label>
        Назва розділу
        <input
          name="title"
          data-testid="chapter-form-title"
          required
          minLength={2}
          maxLength={180}
          defaultValue={chapter?.title}
        />
      </label>
      {chapter ? (
        <>
          <label>
            Конспект (Markdown)
            <textarea
              className="code"
              name="notes"
              data-testid="chapter-form-notes"
              maxLength={60000}
              defaultValue={chapter.notes}
            />
          </label>
          <label>
            Посилання на відео
            <input
              type="url"
              name="video_url"
              data-testid="chapter-form-video-url"
              defaultValue={chapter.video_url}
              placeholder="https://…"
            />
          </label>
          <label>
            Домашнє завдання (Markdown)
            <textarea
              name="homework"
              data-testid="chapter-form-homework"
              maxLength={10000}
              defaultValue={chapter.homework}
            />
          </label>
        </>
      ) : null}
      <label className="check">
        <input
          type="checkbox"
          name="published"
          data-testid="chapter-form-published"
          defaultChecked={!!chapter?.published}
        />
        Опубліковано
      </label>
    </RemoteForm>
  );
}
export function ExerciseForm({
  courseId,
  chapterId,
  exercise,
}: {
  courseId: string;
  chapterId: string;
  exercise?: Exercise;
}) {
  return (
    <RemoteForm
      url={
        "/api/courses/" +
        courseId +
        "/chapters/" +
        chapterId +
        "/exercises" +
        (exercise ? "/" + exercise.id : "")
      }
      method={exercise ? "PATCH" : "POST"}
      label={exercise ? "Зберегти вправу" : "Додати вправу"}
      jsonFields={["options", "tests"]}
      numberFields={["answer"]}
      testId="exercise-form-submit"
    >
      <label>
        Назва вправи
        <input
          name="title"
          data-testid="exercise-form-title"
          required
          minLength={2}
          maxLength={180}
          defaultValue={exercise?.title}
        />
      </label>
      <label>
        Тип
        <select
          name="kind"
          defaultValue={exercise?.kind || "QUIZ"}
          data-testid="exercise-form-kind"
        >
          <option value="QUIZ" data-testid="exercise-form-kind-option-quiz">
            Тест
          </option>
          <option value="CODE" data-testid="exercise-form-kind-option-code">
            JavaScript
          </option>
        </select>
      </label>
      <label>
        Умова
        <textarea
          name="prompt"
          data-testid="exercise-form-prompt"
          required
          maxLength={10000}
          defaultValue={exercise?.prompt}
        />
      </label>
      <label>
        Варіанти тесту (JSON масив рядків)
        <textarea
          className="code"
          name="options"
          data-testid="exercise-form-options"
          defaultValue={
            exercise?.options || '["Перший варіант", "Другий варіант"]'
          }
        />
      </label>
      <label>
        Правильна відповідь тесту (нумерація від 0)
        <input
          type="number"
          name="answer"
          data-testid="exercise-form-answer"
          min={0}
          max={7}
          defaultValue={exercise?.answer || 0}
        />
      </label>
      <label>
        Стартовий JavaScript — функція solve
        <textarea
          className="code"
          name="starter"
          data-testid="exercise-form-starter"
          maxLength={20000}
          defaultValue={
            exercise?.starter || "function solve(a, b) {\n  return a + b;\n}"
          }
        />
      </label>
      <label>
        Тести JavaScript (JSON)
        <textarea
          className="code"
          name="tests"
          data-testid="exercise-form-tests"
          defaultValue={exercise?.tests || '[{"input": [2, 3], "expected": 5}]'}
        />
      </label>
      <p className="muted">
        Для тесту використовуються варіанти й правильна відповідь. Для
        JavaScript — стартовий код та перевірки solve(...input). Зміна вправи
        скидає її результати.
      </p>
    </RemoteForm>
  );
}
export function OrderedList({
  courseId,
  items,
  chapterId,
}: {
  courseId: string;
  items: { id: string; title: string }[];
  chapterId?: string;
}) {
  return (
    <ol className="list" data-testid="ordered-list">
      {items.map((item, index) => {
        const move = (offset: number) => {
          const ids = items.map((i) => i.id);
          [ids[index], ids[index + offset]] = [ids[index + offset], ids[index]];
          return ids;
        };
        return (
          <li key={item.id} className="split" data-testid="ordered-list-item">
            <span>
              {index + 1}.{" "}
              {chapterId ? (
                item.title
              ) : (
                <Link
                  href={"/admin/courses/" + courseId + "/chapters/" + item.id}
                  data-testid="ordered-list-item-link"
                >
                  {item.title}
                </Link>
              )}
            </span>
            <div className="row">
              {index > 0 ? (
                <RemoteForm
                  className="inline"
                  url={
                    "/api/courses/" +
                    courseId +
                    "/chapters/" +
                    (chapterId ? chapterId + "/exercises/" : "") +
                    "reorder"
                  }
                  values={{ ids: move(-1) }}
                  testId="ordered-list-move-up"
                  label={"↑ " + item.title}
                />
              ) : null}
              {index < items.length - 1 ? (
                <RemoteForm
                  className="inline"
                  url={
                    "/api/courses/" +
                    courseId +
                    "/chapters/" +
                    (chapterId ? chapterId + "/exercises/" : "") +
                    "reorder"
                  }
                  values={{ ids: move(1) }}
                  testId="ordered-list-move-down"
                  label={"↓ " + item.title}
                />
              ) : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
export function AttachmentsEditor({
  courseId,
  files,
}: {
  courseId: string;
  files: { id: string; name: string }[];
}) {
  return (
    <div className="stack">
      <UploadForm courseId={courseId} />
      <ul className="list" data-testid="attachments-list">
        {files.map((f) => (
          <li className="split" key={f.id} data-testid="attachments-item">
            <a
              href={"/api/courses/" + courseId + "/attachments/" + f.id}
              data-testid="attachments-link"
            >
              {f.name}
            </a>
            <RemoteForm
              className="inline"
              url={"/api/courses/" + courseId + "/attachments/" + f.id}
              method="DELETE"
              label="Видалити файл"
              testId="attachments-delete"
              confirm={"Видалити " + f.name + "?"}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
