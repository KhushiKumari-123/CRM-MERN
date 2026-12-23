import React from "react";

import styles from "../../components/Dashboard/AdminDashboard/Dashboard.module.css";

const TaskList = ({ tasks = [] }) => {
  return (
    <div className={`card mb-4 ${styles.userTable}`}>
      <div className="card-header">
        <i className="fas fa-table me-1"></i>
        Task List
      </div>
      <div className="card-body">
        <div
          className="table-responsive"
          style={{ maxHeight: "440px", overflowY: "auto" }}
        >
          <table className={`table ${styles.userTable}`}>
            <thead className="thead-dark">
              <tr>
                <th>Id</th>
                <th>Title</th>
                <th>Description</th>
                <th>Assigned To</th>
                <th>Created Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {tasks.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center">
                    No tasks found
                  </td>
                </tr>
              ) : (
                tasks.map((task, index) => (
                  <tr key={task._id}>
                    <td>{index + 1}</td>
                    <td>{task.title}</td>
                    <td>{task.description}</td>
                    <td>{task.assignedTo}</td>
                    <td>{new Date(task.createdAt).toLocaleDateString()}</td>
                    <td>{task.status}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TaskList;
