// SAMPLE DATA ONLY. Stands in for the backend while VITE_API_URL is not set.
// Everything lives in memory: changes are lost when the page reloads.
import { AxiosError } from "axios";

const DEMO_USER_ID = "demo-user";

let users = [
  { _id: "demo-admin", name: "Demo Admin", email: "admin@example.com", role: "admin", status: "Active", mobile: "5550100", add: "Sample City", desc: "Sample admin" },
  { _id: DEMO_USER_ID, name: "Demo User", email: "user@example.com", role: "user", status: "Active", mobile: "5550101", add: "Sample Town", desc: "Sample user" },
  { _id: "demo-inactive", name: "Demo Inactive", email: "inactive@example.com", role: "user", status: "InActive", mobile: "5550102", add: "Sample Village", desc: "Sample inactive user" },
];

let tickets = [
  { _id: "demo-ticket-1", title: "Sample: page will not load", description: "Sample ticket waiting for review.", imageUrl: "/vite.svg", status: "pending", reason: "", createdAt: "2026-12-01T09:00:00Z", createdBy: DEMO_USER_ID },
  { _id: "demo-ticket-2", title: "Sample: form error", description: "Sample ticket that was approved.", imageUrl: "/vite.svg", status: "approved", reason: "", createdAt: "2026-12-03T09:00:00Z", createdBy: DEMO_USER_ID },
  { _id: "demo-ticket-3", title: "Sample: wrong total", description: "Sample ticket that was resolved.", imageUrl: "/vite.svg", status: "resolved", reason: "Sample solution", createdAt: "2026-12-05T09:00:00Z", createdBy: "demo-inactive" },
];

let tasks = [
  { _id: "demo-task-1", title: "Sample: build landing page", description: "Sample pending task.", assignedTo: DEMO_USER_ID, status: "Pending", createdAt: "2026-12-02T09:00:00Z" },
  { _id: "demo-task-2", title: "Sample: add search", description: "Sample submitted task.", assignedTo: DEMO_USER_ID, status: "Submitted", frontendUrl: "https://example.com", backendUrl: "https://example.com/api", createdAt: "2026-12-04T09:00:00Z" },
];

const newId = (type) => `demo-${type}-${Date.now()}`;
const ok = (data, status = 200) => ({ status, data });
const fail = (status, message) => ({ status, data: { message } });
const count = (list, status) => list.filter((x) => x.status === status).length;

const ticketSummary = (list) => ({
  tickets: list,
  totalTickets: list.length,
  pendingTickets: count(list, "pending"),
  approvedTickets: count(list, "approved"),
  resolvedTickets: count(list, "resolved"),
});

const updateById = (list, id, changes) =>
  list.map((x) => (x._id === id ? { ...x, ...changes } : x));

function handle(method, path, body, params) {
  const [area, action, id, extra] = path.split("/").filter(Boolean);
  const route = `${method} ${area}/${action ?? ""}`;

  switch (route) {
    case "post user/login": {
      const user = users.find((u) => u.email === body.email);
      return user
        ? ok({ message: "Signed in to the demo", token: "demo", userData: user })
        : fail(401, "Demo mode: sign in as admin@example.com or user@example.com");
    }
    case "get user/getdata":
      return ok({
        message: "Sample users loaded",
        userData: users,
        totalUsers: users.length,
        activeUsers: count(users, "Active"),
        inactiveUsers: users.length - count(users, "Active"),
      });
    case "get user/getuser": {
      const user = users.find((u) => u._id === id);
      return user ? ok({ ...user, password: "" }) : fail(404, "User not found");
    }
    case "post user/register": {
      const { password, ...profile } = body;
      users = [...users, { ...profile, _id: newId("user"), role: "user" }];
      return ok({ message: "User added to the demo" }, 201);
    }
    case "put user/updateuser": {
      const { password, ...profile } = body;
      users = updateById(users, id, profile);
      return ok({ message: "Demo user updated" });
    }
    case "delete user/deleteuser":
      users = users.filter((u) => u._id !== id);
      return ok({ message: "Demo user deleted" });

    case "get tickets/":
      return ok(ticketSummary(tickets));
    case "get tickets/user":
      return ok(ticketSummary(tickets.filter((t) => t.createdBy === DEMO_USER_ID)));
    case "post tickets/create":
      tickets = [
        ...tickets,
        { ...body, _id: newId("ticket"), status: "pending", reason: "", createdAt: new Date().toISOString(), createdBy: DEMO_USER_ID },
      ];
      return ok({ message: "Ticket added to the demo" }, 201);
    case "put tickets/edit":
      tickets = updateById(tickets, id, body);
      return ok({ message: "Demo ticket updated" });
    case "put tickets/status":
      tickets = updateById(tickets, id, { status: extra, reason: body.reason });
      return ok({ message: "Demo ticket updated" });

    case "get task/tasks":
      if (id === "status") {
        return ok(tasks.filter((t) => !params.status || t.status === params.status));
      }
      return ok({
        tasks,
        totalTasks: tasks.length,
        pendingTasks: count(tasks, "Pending"),
        submittedTasks: count(tasks, "Submitted"),
      });
    case "get task/user":
      return ok(tasks.filter((t) => t.assignedTo === DEMO_USER_ID));
    case "get task/taskID": {
      const task = tasks.find((t) => t._id === id);
      return task ? ok(task) : fail(404, "Task not found");
    }
    case "post task/create":
      if (!users.some((u) => u._id === body.assignedTo)) {
        return fail(404, "No demo user has that ID");
      }
      tasks = [
        ...tasks,
        { ...body, _id: newId("task"), status: "Pending", createdAt: new Date().toISOString() },
      ];
      return ok({ message: "Task added to the demo" }, 201);
    case "put task/submit":
      tasks = updateById(tasks, id, { ...body, status: "Submitted" });
      return ok({ message: "Demo task submitted" });
    default:
  }

  if (method === "get" && area === "tickets") {
    const ticket = tickets.find((t) => t._id === action);
    return ticket ? ok({ ticket }) : fail(404, "Ticket not found");
  }
  // Includes password reset: no email can be sent without the real backend.
  return fail(404, "Not available in demo mode");
}

export default async function demoAdapter(config) {
  const body = config.data ? JSON.parse(config.data) : {};
  const result = handle(config.method, config.url, body, config.params ?? {});
  const response = { ...result, statusText: "", headers: {}, config, request: null };

  if (response.status >= 400) {
    throw new AxiosError(
      response.data.message,
      AxiosError.ERR_BAD_REQUEST,
      config,
      null,
      response
    );
  }
  return response;
}
