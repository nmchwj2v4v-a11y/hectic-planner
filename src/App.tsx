import { useEffect, useState } from "react";

type Priority = "Low" | "Medium" | "High";
type Filter = "All" | "Pending" | "Completed" | "Overdue";
type SortOption = "Newest" | "Oldest" | "Due Date" | "High Priority" | "Low Priority";

type Task = {
  id: number;
  subject: string;
  text: string;
  completed: boolean;
  dueDate: string;
  priority: Priority;
};

function App() {
  const [task, setTask] = useState("");
  const [subject, setSubject] = useState("General");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState<Priority>("Medium");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter>("All");
  const [sort, setSort] = useState<SortOption>("Newest");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [message, setMessage] = useState("");

  const defaultTasks: Task[] = [
  {
    id: 1,
    subject: "MKT605",
    text: "Sit for Final Test",
    completed: false,
    dueDate: "2026-06-30",
    priority: "High",
  },
  {
    id: 2,
    subject: "MKT668",
    text: "Submit assignment & presentation",
    completed: false,
    dueDate: "2026-07-01",
    priority: "High",
  },
  {
    id: 3,
    subject: "Internship",
    text: "Interview - Pestmaster (2:00 PM)",
    completed: false,
    dueDate: "2026-07-01",
    priority: "Medium",
  },
  {
    id: 4,
    subject: "Internship",
    text: "Interview - Grayscale360 Sdn. Bhd. (9:50 AM)",
    completed: false,
    dueDate: "2026-07-02",
    priority: "Medium",
  },
  {
    id: 5,
    subject: "MGT555",
    text: "Sit for Final Test",
    completed: false,
    dueDate: "2026-07-06",
    priority: "High",
  },
  {
    id: 6,
    subject: "CTU554",
    text: "Final Test (KIV)",
    completed: false,
    dueDate: "2026-07-09",
    priority: "Medium",
  },
  {
    id: 7,
    subject: "MKT667",
    text: "Submit assignment",
    completed: false,
    dueDate: "2026-07-11",
    priority: "High",
  },
  {
    id: 8,
    subject: "MKT668",
    text: "Sit for Final Test",
    completed: false,
    dueDate: "2026-07-12",
    priority: "High",
  },
  {
    id: 9,
    subject: "MGT555",
    text: "Submit assignment",
    completed: false,
    dueDate: "2026-07-18",
    priority: "High",
  },
];

 const [tasks, setTasks] = useState<Task[]>(defaultTasks);

  useEffect(() => {
    localStorage.setItem("hectic-planner-tasks", JSON.stringify(tasks));
  }, [tasks]);

  function showMessage(text: string) {
    setMessage(text);
    setTimeout(() => setMessage(""), 2000);
  }

  function isOverdue(date: string, completed: boolean) {
    if (!date || completed) return false;
    const today = new Date().toISOString().split("T")[0];
    return date < today;
  }

  function addOrUpdateTask() {
    if (task.trim() === "") return;

    if (editingId !== null) {
      setTasks(
        tasks.map((item) =>
          item.id === editingId
            ? { ...item, subject, text: task.trim(), dueDate, priority }
            : item
        )
      );
      setEditingId(null);
      showMessage("Task updated successfully");
    } else {
      setTasks([
        {
          id: Date.now(),
          subject,
          text: task.trim(),
          completed: false,
          dueDate,
          priority,
        },
        ...tasks,
      ]);
      showMessage("Task added successfully");
    }

    setTask("");
    setSubject("General");
    setDueDate("");
    setPriority("Medium");
  }

  function editTask(item: Task) {
    setEditingId(item.id);
    setSubject(item.subject);
    setTask(item.text);
    setDueDate(item.dueDate);
    setPriority(item.priority);
  }

  function cancelEdit() {
    setEditingId(null);
    setTask("");
    setSubject("General");
    setDueDate("");
    setPriority("Medium");
  }

  function toggleTask(id: number) {
    setTasks(
      tasks.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  }

  function deleteTask(id: number) {
    const confirmDelete = window.confirm("Delete this task?");
    if (!confirmDelete) return;

    setTasks(tasks.filter((item) => item.id !== id));
    showMessage("Task deleted");
  }

  function clearCompleted() {
    const confirmClear = window.confirm("Clear completed tasks?");
    if (!confirmClear) return;

    setTasks(tasks.filter((item) => !item.completed));
    showMessage("Completed tasks cleared");
  }

  function resetTasks() {
    const confirmReset = window.confirm("Reset planner to default subject tasks?");
    if (!confirmReset) return;

    setTasks(defaultTasks);
    showMessage("Planner reset");
  }

  const completedCount = tasks.filter((item) => item.completed).length;
  const pendingCount = tasks.filter((item) => !item.completed).length;
  const overdueCount = tasks.filter((item) =>
    isOverdue(item.dueDate, item.completed)
  ).length;

  const progress =
    tasks.length === 0 ? 0 : Math.round((completedCount / tasks.length) * 100);

  const priorityRank: Record<Priority, number> = {
    High: 3,
    Medium: 2,
    Low: 1,
  };

  const filteredTasks = tasks
    .filter((item) => {
      const matchesSearch =
        item.text.toLowerCase().includes(search.toLowerCase()) ||
        item.subject.toLowerCase().includes(search.toLowerCase());

      if (filter === "Completed") return matchesSearch && item.completed;
      if (filter === "Pending") return matchesSearch && !item.completed;
      if (filter === "Overdue")
        return matchesSearch && isOverdue(item.dueDate, item.completed);

      return matchesSearch;
    })
    .sort((a, b) => {
      if (sort === "Newest") return b.id - a.id;
      if (sort === "Oldest") return a.id - b.id;

      if (sort === "Due Date") {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return a.dueDate.localeCompare(b.dueDate);
      }

      if (sort === "High Priority") {
        return priorityRank[b.priority] - priorityRank[a.priority];
      }

      if (sort === "Low Priority") {
        return priorityRank[a.priority] - priorityRank[b.priority];
      }

      return 0;
    });

  return (
    <div style={pageStyle}>
      <main style={containerStyle}>
        <p style={labelStyle}>Minimal Study Planner</p>
        <h1 style={titleStyle}>Hectic Week Planner</h1>
        <p style={subtitleStyle}>
          Plan your subjects, deadlines, priorities, and weekly tasks.
        </p>

        {message && <div style={messageStyle}>{message}</div>}

        <section style={summaryGridStyle}>
          <SummaryCard title="Total" value={tasks.length} />
          <SummaryCard title="Pending" value={pendingCount} />
          <SummaryCard title="Completed" value={completedCount} positive />
          <SummaryCard title="Overdue" value={overdueCount} negative />
        </section>

        <section style={progressBoxStyle}>
          <div style={progressHeaderStyle}>
            <strong>Progress</strong>
            <strong>{progress}%</strong>
          </div>

          <div style={progressTrackStyle}>
            <div style={{ ...progressBarStyle, width: `${progress}%` }} />
          </div>
        </section>

        <section style={formStyle}>
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            style={inputStyle}
          >
            <option>General</option>
            <option>MKT605</option>
            <option>MKT668</option>
            <option>Internship</option>
            <option>Personal</option>
          </select>

          <input
            type="text"
            placeholder="Task name"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") addOrUpdateTask();
            }}
            style={inputStyle}
          />

          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            style={inputStyle}
          />

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
            style={inputStyle}
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>

          <button onClick={addOrUpdateTask} style={primaryButtonStyle}>
            {editingId !== null ? "Update" : "Add"}
          </button>

          {editingId !== null && (
            <button onClick={cancelEdit} style={secondaryButtonStyle}>
              Cancel
            </button>
          )}
        </section>

        <section style={toolGridStyle}>
          <input
            type="text"
            placeholder="Search subject or task"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={inputStyle}
          />

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as Filter)}
            style={inputStyle}
          >
            <option>All</option>
            <option>Pending</option>
            <option>Completed</option>
            <option>Overdue</option>
          </select>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            style={inputStyle}
          >
            <option>Newest</option>
            <option>Oldest</option>
            <option>Due Date</option>
            <option>High Priority</option>
            <option>Low Priority</option>
          </select>

          <button onClick={clearCompleted} style={secondaryButtonStyle}>
            Clear Done
          </button>

          <button onClick={resetTasks} style={dangerButtonStyle}>
            Reset
          </button>
        </section>

        <p style={countStyle}>
          Showing {filteredTasks.length} of {tasks.length} tasks
        </p>

        <section>
          {filteredTasks.length === 0 ? (
            <div style={emptyStyle}>No task found.</div>
          ) : (
            filteredTasks.map((item) => {
              const overdue = isOverdue(item.dueDate, item.completed);

              return (
                <article
                  key={item.id}
                  style={{
                    ...taskCardStyle,
                    backgroundColor: item.completed
                      ? "#EEF7F0"
                      : overdue
                      ? "#FFF1F2"
                      : "#FFFFFF",
                    borderColor: overdue
                      ? "#F4A6B7"
                      : item.completed
                      ? "#B7D7BD"
                      : "#F0DBE2",
                  }}
                >
                  <div>
                    <div style={badgeRowStyle}>
                      <span style={subjectBadgeStyle}>{item.subject}</span>

                      <button
                        onClick={() => toggleTask(item.id)}
                        style={{
                          ...statusBadgeStyle,
                          backgroundColor: item.completed ? "#9CAF88" : "#F7D6DC",
                          color: item.completed ? "white" : "#8A5A64",
                        }}
                      >
                        {item.completed ? "Completed" : "Pending"}
                      </button>

                      {overdue && <span style={overdueBadgeStyle}>Overdue</span>}

                      <span
                        style={{
                          ...priorityBadgeStyle,
                          backgroundColor:
                            item.priority === "High" ? "#FFF1F2" : "#EEF7F0",
                          color:
                            item.priority === "High" ? "#BE123C" : "#52796F",
                        }}
                      >
                        {item.priority} Priority
                      </span>
                    </div>

                    <h3
                      style={{
                        margin: "12px 0 8px",
                        textDecoration: item.completed ? "line-through" : "none",
                        color: item.completed ? "#6B7280" : "#374151",
                      }}
                    >
                      {item.text}
                    </h3>

                    <p style={detailStyle}>Due: {item.dueDate || "No date"}</p>
                  </div>

                  <div style={actionStyle}>
                    <button onClick={() => editTask(item)} style={editButtonStyle}>
                      Edit
                    </button>

                    <button
                      onClick={() => deleteTask(item.id)}
                      style={deleteButtonStyle}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              );
            })
          )}
        </section>
      </main>
    </div>
  );
}

function SummaryCard({
  title,
  value,
  positive,
  negative,
}: {
  title: string;
  value: number;
  positive?: boolean;
  negative?: boolean;
}) {
  return (
    <div
      style={{
        padding: "16px",
        borderRadius: "18px",
        backgroundColor: positive ? "#EEF7F0" : negative ? "#FFF1F2" : "#FFFFFF",
        border: positive
          ? "1px solid #B7D7BD"
          : negative
          ? "1px solid #F4A6B7"
          : "1px solid #F0DBE2",
      }}
    >
      <p style={{ margin: 0, color: "#6B7280", fontSize: "13px" }}>{title}</p>
      <h2
        style={{
          margin: "6px 0 0",
          color: positive ? "#52796F" : negative ? "#BE123C" : "#374151",
        }}
      >
        {value}
      </h2>
    </div>
  );
}

const pageStyle: React.CSSProperties = {
  minHeight: "100vh",
  background: "linear-gradient(135deg, #FFF8F9, #E6F0EA)",
  padding: "40px 18px",
  fontFamily: "Arial",
  color: "#374151",
};

const containerStyle: React.CSSProperties = {
  maxWidth: "980px",
  margin: "0 auto",
  backgroundColor: "rgba(255,255,255,0.92)",
  borderRadius: "28px",
  padding: "32px",
  boxShadow: "0 20px 60px rgba(82,121,111,0.18)",
};

const labelStyle: React.CSSProperties = {
  margin: 0,
  color: "#BE6F82",
  fontWeight: 700,
  fontSize: "12px",
  letterSpacing: "1px",
  textTransform: "uppercase",
};

const titleStyle: React.CSSProperties = {
  margin: "8px 0",
  fontSize: "38px",
};

const subtitleStyle: React.CSSProperties = {
  margin: 0,
  color: "#6B7280",
  marginBottom: "24px",
};

const messageStyle: React.CSSProperties = {
  padding: "12px 14px",
  backgroundColor: "#EEF7F0",
  color: "#52796F",
  borderRadius: "14px",
  marginBottom: "18px",
  fontWeight: 700,
};

const summaryGridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(4, 1fr)",
  gap: "12px",
  marginBottom: "20px",
};

const progressBoxStyle: React.CSSProperties = {
  backgroundColor: "#FBF7F4",
  padding: "18px",
  borderRadius: "20px",
  marginBottom: "20px",
  border: "1px solid #F0DBE2",
};

const progressHeaderStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  marginBottom: "8px",
};

const progressTrackStyle: React.CSSProperties = {
  height: "12px",
  backgroundColor: "#EADFD8",
  borderRadius: "999px",
  overflow: "hidden",
};

const progressBarStyle: React.CSSProperties = {
  height: "100%",
  backgroundColor: "#9CAF88",
  borderRadius: "999px",
};

const formStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "140px 1fr 160px 140px 110px 110px",
  gap: "10px",
  marginBottom: "16px",
};

const toolGridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "1fr 150px 150px 130px 100px",
  gap: "10px",
  marginBottom: "16px",
};

const inputStyle: React.CSSProperties = {
  padding: "12px 14px",
  borderRadius: "14px",
  border: "1px solid #E8C8D0",
  backgroundColor: "white",
  outline: "none",
  fontSize: "14px",
  color: "#374151",
};

const primaryButtonStyle: React.CSSProperties = {
  border: "none",
  borderRadius: "14px",
  backgroundColor: "#E8AEB7",
  color: "white",
  fontWeight: 700,
  cursor: "pointer",
};

const secondaryButtonStyle: React.CSSProperties = {
  border: "1px solid #B7D7BD",
  borderRadius: "14px",
  backgroundColor: "#EEF7F0",
  color: "#52796F",
  fontWeight: 700,
  cursor: "pointer",
};

const dangerButtonStyle: React.CSSProperties = {
  border: "1px solid #F4A6B7",
  borderRadius: "14px",
  backgroundColor: "#FFF1F2",
  color: "#BE123C",
  fontWeight: 700,
  cursor: "pointer",
};

const countStyle: React.CSSProperties = {
  color: "#6B7280",
  marginBottom: "14px",
};

const emptyStyle: React.CSSProperties = {
  textAlign: "center",
  padding: "38px",
  borderRadius: "20px",
  backgroundColor: "#F7F2EE",
  color: "#6B7280",
};

const taskCardStyle: React.CSSProperties = {
  padding: "18px",
  marginBottom: "12px",
  borderRadius: "20px",
  border: "1px solid",
  display: "flex",
  justifyContent: "space-between",
  gap: "16px",
  boxShadow: "0 8px 22px rgba(47,62,53,0.06)",
};

const badgeRowStyle: React.CSSProperties = {
  display: "flex",
  gap: "8px",
  flexWrap: "wrap",
};

const subjectBadgeStyle: React.CSSProperties = {
  padding: "7px 12px",
  borderRadius: "999px",
  backgroundColor: "#FBF0F3",
  color: "#BE6F82",
  fontWeight: 700,
  fontSize: "12px",
};

const statusBadgeStyle: React.CSSProperties = {
  padding: "7px 12px",
  borderRadius: "999px",
  border: "none",
  fontWeight: 700,
  fontSize: "12px",
  cursor: "pointer",
};

const overdueBadgeStyle: React.CSSProperties = {
  padding: "7px 12px",
  borderRadius: "999px",
  backgroundColor: "#FFF1F2",
  color: "#BE123C",
  fontWeight: 700,
  fontSize: "12px",
};

const priorityBadgeStyle: React.CSSProperties = {
  padding: "7px 12px",
  borderRadius: "999px",
  fontWeight: 700,
  fontSize: "12px",
};

const detailStyle: React.CSSProperties = {
  margin: "4px 0",
  color: "#6B7280",
};

const actionStyle: React.CSSProperties = {
  display: "flex",
  gap: "8px",
  alignItems: "flex-start",
};

const editButtonStyle: React.CSSProperties = {
  padding: "9px 12px",
  borderRadius: "12px",
  border: "1px solid #B7D7BD",
  backgroundColor: "#EEF7F0",
  color: "#52796F",
  fontWeight: 700,
  cursor: "pointer",
};

const deleteButtonStyle: React.CSSProperties = {
  padding: "9px 12px",
  borderRadius: "12px",
  border: "1px solid #F4A6B7",
  backgroundColor: "#FFF1F2",
  color: "#BE123C",
  fontWeight: 700,
  cursor: "pointer",
};

export default App;