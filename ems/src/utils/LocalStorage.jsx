export const employees = [
  {
    id: 1,
    firstName: "Arif",
    email: "employee1@example.com",
    password: "123",
    taskCounts: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 0,
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Update website",
        taskDescription: "Update the homepage with new banners.",
        taskDate: "2024-10-12",
        category: "Design",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Client Meeting",
        taskDescription: "Discuss project requirements with client.",
        taskDate: "2024-10-10",
        category: "Meeting",
      },
    ],
  },
  {
    id: 2,
    firstName: "Rahim",
    email: "employee2@example.com",
    password: "123",
    taskCounts: {
      active: 1,
      newTask: 0,
      completed: 0,
      failed: 0,
    },
    tasks: [
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Database Optimization",
        taskDescription: "Optimize queries for faster load times.",
        taskDate: "2024-10-15",
        category: "Development",
      },
    ],
  },
  {
    id: 3,
    firstName: "Karim",
    email: "employee3@example.com",
    password: "123",
    taskCounts: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 0,
    },
    tasks: [
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Prepare Presentation",
        taskDescription: "Prepare slides for the upcoming seminar.",
        taskDate: "2024-10-05",
        category: "Documentation",
      },
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Fix Bugs",
        taskDescription: "Resolve reported UI bugs.",
        taskDate: "2024-10-14",
        category: "Development",
      },
    ],
  },
  {
    id: 4,
    firstName: "Jamal",
    email: "employee4@example.com",
    password: "123",
    taskCounts: {
      active: 0,
      newTask: 0,
      completed: 0,
      failed: 1,
    },
    tasks: [
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Server Maintenance",
        taskDescription: "Upgrade server packages.",
        taskDate: "2024-10-01",
        category: "IT",
      },
    ],
  },
  {
    id: 5,
    firstName: "Kamal",
    email: "employee5@example.com",
    password: "123",
    taskCounts: {
      active: 2,
      newTask: 1,
      completed: 0,
      failed: 0,
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Social Media Campaign",
        taskDescription: "Launch the new ad campaign on FB.",
        taskDate: "2024-10-16",
        category: "Marketing",
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Write Blog Post",
        taskDescription: "Write an article about React Context.",
        taskDate: "2024-10-18",
        category: "Content",
      },
    ],
  },
];

export const admin = [
  {
    id: 1,
    firstName: "Admin",
    email: "admin@example.com",
    password: "123",
  },
];


export const setLocalStorage = () => {
    localStorage.setItem("employees", JSON.stringify(employees));
    localStorage.setItem("admin", JSON.stringify(admin));
  
}

export const getLocalStorage = () => {
    const employeesData = JSON.parse(localStorage.getItem("employees"));
    const adminData = JSON.parse(localStorage.getItem("admin"));


    console.log(employeesData, adminData);
  
};