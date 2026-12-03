
const users = [
  { name: "Adil", role: "dev", active: true },
  { name: "Rabeeh", role: "reviewer", active: false },
  { name: "Mahroof", role: "dev", active: true }
];

    const activeDevs = users.filter((user) => user.role === "dev" && user.active)
    const names = activeDevs.map((user) => user.name.toLocaleUpperCase())

    console.log(names)

