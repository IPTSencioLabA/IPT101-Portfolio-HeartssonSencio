export const book = {
  title: "Java Scripting",
  author: "Jonas Bareng",
  pages: 123,

    Summary() {
    return `"${this.title}" by ${this.author} (${this.pages} pages)`;
  },
};

export const student = {
    name: "Heartsson D. Sencio",
    course: "BSIT",
    year: 2,
    greet() {
        return `Hi My Name Is ${this.name} And Im A${this.course} student, and ${this.year} year this year`;
    }
}
//it commit -m "Your commit message - $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')"