<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<html>
<head>
    <title>To-Do List</title>
    <link rel="stylesheet" href="${pageContext.request.contextPath}/resources/css/style.css">
    <script src="${pageContext.request.contextPath}/resources/js/main.js" defer></script>
</head>
<body>
<header>
    <h1>To-Do List</h1>
    <div>
        👤 ${userName} | <a href="logout" style="color:white;">Logout</a>
    </div>
</header>

<button onclick="openAddTaskForm()">➕ Add Task</button>

<nav>
    <button onclick="showTable('waitingTasks')">Waiting</button>
    <button onclick="showTable('startedTasks')">Started</button>
    <button onclick="showTable('completedTasks')">Completed</button>
    <button onclick="showTable('deletedTasks')">Deleted</button>
</nav>

<section id="waitingTasks" class="task-table">
    <h2>Waiting Tasks</h2>
    <table>
        <tr><th>ID</th><th>Title</th><th>Description</th><th>Due Date</th><th>Created Date</th><th>Actions</th></tr>
        <!-- Waiting tasks here -->
    </table>
</section>

<section id="startedTasks" class="task-table" style="display:none;">
    <h2>Started Tasks</h2>
    <table>
        <tr><th>ID</th><th>Title</th><th>Description</th><th>Due Date</th><th>Created Date</th><th>Started Date</th><th>Actions</th></tr>
    </table>
</section>

<section id="completedTasks" class="task-table" style="display:none;">
    <h2>Completed Tasks</h2>
    <table>
        <tr><th>ID</th><th>Title</th><th>Description</th><th>Due Date</th><th>Created Date</th><th>Started Date</th><th>Completed Date</th></tr>
    </table>
</section>

<section id="deletedTasks" class="task-table" style="display:none;">
    <h2>Deleted Tasks</h2>
    <table>
        <tr><th>ID</th><th>Title</th><th>Description</th><th>Due Date</th><th>Created Date</th><th>Started Date</th></tr>
    </table>
</section>
</body>
</html>
