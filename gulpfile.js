const gulp = require('gulp');
const pug = require('gulp-pug');
const sass = require('gulp-sass')(require('sass'));
const autoprefixer = require('gulp-autoprefixer');
const cleanCSS = require('gulp-clean-css');
const concat = require('gulp-concat');
const uglify = require('gulp-uglify');
const imagemin = require('gulp-imagemin').default;
const browserSync = require('browser-sync');
const sourcemaps = require('gulp-sourcemaps');
const plumber = require('gulp-plumber');
const { deleteAsync } = require('del');

const src = 'src';
const dist = 'dist';

// Clean dist folder
function clean() {
  return deleteAsync([dist]);
}

// Compile Pug templates
function compilePug() {
  return gulp.src(`${src}/pug/*.pug`)
    .pipe(plumber())
    .pipe(pug({
      pretty: true
    }))
    .pipe(gulp.dest(dist));
}

// Compile Sass
function compileSass() {
  return gulp.src(`${src}/sass/main.scss`)
    .pipe(plumber())
    .pipe(sourcemaps.init())
    .pipe(sass().on('error', sass.logError))
    .pipe(autoprefixer())
    .pipe(cleanCSS())
    .pipe(sourcemaps.write('.'))
    .pipe(gulp.dest(`${dist}/css`))
    .pipe(browserSync.stream());
}

// Compile and minify JS
function compileJS() {
  return gulp.src(`${src}/js/*.js`)
    .pipe(plumber())
    .pipe(sourcemaps.init())
    .pipe(concat('main.js'))
    .pipe(uglify())
    .pipe(sourcemaps.write('.'))
    .pipe(gulp.dest(`${dist}/js`));
}

// Optimize images
function optimizeImages() {
  return gulp.src(`${src}/images/**/*`)
    .pipe(imagemin())
    .pipe(gulp.dest(`${dist}/images`));
}

// Copy fonts
function copyFonts() {
  return gulp.src(`${src}/fonts/**/*`)
    .pipe(gulp.dest(`${dist}/fonts`));
}


// Browser sync
function serve() {
  browserSync.init({
    server: {
      baseDir: dist
    },
    port: 3000
  });
}

// Watch files
function watchFiles() {
  gulp.watch(`${src}/pug/**/*.pug`, compilePug).on('change', browserSync.reload);
  gulp.watch(`${src}/sass/**/*.scss`, compileSass);
  gulp.watch(`${src}/js/**/*.js`, compileJS).on('change', browserSync.reload);
  gulp.watch(`${src}/images/**/*`, optimizeImages).on('change', browserSync.reload);
}

// Build task
const build = gulp.series(
  clean,
  gulp.parallel(
    compilePug,
    compileSass,
    compileJS,
    optimizeImages,
    copyFonts
  )
);

// Development task
const dev = gulp.series(
  build,
  gulp.parallel(serve, watchFiles)
);


// Export tasks
exports.clean = clean;
exports.compilePug = compilePug;
exports.compileSass = compileSass;
exports.compileJS = compileJS;
exports.optimizeImages = optimizeImages;
exports.copyFonts = copyFonts;
exports.build = build;
exports.dev = dev;
exports.watch = watchFiles;
exports.default = build;

