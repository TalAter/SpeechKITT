module.exports = function(grunt) {
  "use strict";

  // Project configuration.
  grunt.initConfig({
    pkg: grunt.file.readJSON('package.json'),
    uglify: {
      dist: {
        options: {
          output: {
            comments: /^! /
          }
        },
        files: {
          'dist/speechkitt.min.js': ['src/speechkitt.js']
        }
      }
    },
  });

  grunt.loadNpmTasks('grunt-contrib-uglify');

  function scriptTask(name, script) {
    grunt.registerTask(name, function() {
      var done = this.async();
      require('node:child_process').spawn(process.execPath, [script], {
        stdio: 'inherit'
      }).on('error', function(error) {
        grunt.log.error(error);
        done(false);
      }).on('exit', function(code) {
        done(code === 0);
      });
    });
  }

  scriptTask('lint', 'scripts/lint.cjs');
  scriptTask('sass', 'scripts/styles.cjs');
  scriptTask('jasmine', 'scripts/test.cjs');
  scriptTask('markdox', 'scripts/docs.cjs');
  grunt.registerTask('watch', function() {
    var done = this.async();
    require('node:child_process').spawn(process.execPath, [
      '--watch', '--watch-path=src', '--watch-path=test/spec', '--watch-path=test/vendor',
      '--watch-path=test/helper_functions.js', '--watch-path=test/matchers.js',
      '--watch-path=test/init_corti.js', '--watch-path=test/reporter.js', '--watch-path=test/SpecRunner.html',
      '--watch-path=themes', 'scripts/watch.cjs'
    ], {stdio: 'inherit'}).on('exit', function(code) { done(code === 0); });
  });
  grunt.registerTask('jshint', ['lint']);
  grunt.registerTask('build', ['uglify', 'sass', 'markdox']);
  grunt.registerTask('test', ['lint', 'sass', 'jasmine']);
  grunt.registerTask('default', ['lint', 'build', 'jasmine']);
};
