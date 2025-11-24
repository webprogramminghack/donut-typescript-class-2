function printNameAndAge(name: string, options: { debugMode: boolean }) {
  console.log(name, options);
}

printNameAndAge("John");
printNameAndAge("John", { debugMode: true });

function printNameAndAge2(name: string, options?: { debugMode: boolean }) {
  console.log(name, options);
}

printNameAndAge2("John");
printNameAndAge2("John", { debugMode: true });
printNameAndAge2("John", {});

function printNameAndAge3(name: string, options?: { debugMode?: boolean }) {
  console.log(name, options);
}

printNameAndAge3("John");
printNameAndAge3("John", { debugMode: true });
printNameAndAge3("John", {});
