var programmingLanguages = [
  "Scala",
  "Java",
  "Go",
  "Swift",
  "Cobol",
  "JavaScript",
  "Python",
  "Ruby",
  "Elm",
  "Rust",
  "C#"
];

// console.log(programmingLanguages);

for (var item of programmingLanguages) {
  console.log(`I want to learn ${item}!`);
};

programmingLanguages.forEach(function (language, index) {
  console.log(`${index  + 1}. ${language.toUpperCase()}`);
});

var updatedLanguages = programmingLanguages.filter(function (item) {
    return item.includes("y");
});

console.log(updatedLanguages);