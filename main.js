const cities = ["London", "Paris", "Madrid", "Prada"];

// cities.includes('Madrid');
// cities.indexOf('Prada');

const developers = [
    {
        id: 1,
        fullName: "Maxim Turchin",
        skills: ["html", "css", "js"],
        area: "frontend",
    },
    {
        id: 2,
        fullName: "Oleg Popov",
        skills: ["PHP", "css", "js"],
        area: "frontend",
    },
    {
        id: 3,
        fullName: "Nikita Fedotov",
        skills: ["html", "css", "MSSQL"],
        area: "backend",
    },
    {
        id: 4,
        fullName: "Sam Wilson",
        skills: ["html", "css", "js", "PHP"],
        area: "fullstack",
    },
];

console.log(developers.find(item => item.area === 'frontend'));
console.log(developers.find(item => item.skills.includes('MSSQL')));

const find = developers.findIndex((item) => item.skills.includes("MSSQL"));

console.log(developers[find].area);
