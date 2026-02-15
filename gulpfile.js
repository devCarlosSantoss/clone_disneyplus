const gulp = require("gulp");
const saas = require("gulp-sass")(require("sass"));

// Transforma o o scss da pasta styles em css usando o sass
function styles() {
  return gulp
    .src("./src/styles/*.scss") // Pega o scss da pasta
    .pipe(saas({ outputStyle: "compressed" })) // Comprime e transforma em css
    .pipe(gulp.dest('./dist/css')); // Envia os arquivos css para o destino especificado
}

// Exporta a função styles
exports.default = styles;
exports.watch = function() {
    gulp.watch('./src/styles/*.scss', gulp.parallel(styles))
}
