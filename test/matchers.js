beforeEach(function() {
  jasmine.addMatchers({
    toHaveLength: function() {
      return {compare: function(actual, expected) { return {pass: actual.length === expected}; }};
    },
    toHaveClass: function() {
      return {compare: function(actual, expected) { return {pass: $(actual).hasClass(expected)}; }};
    },
    toBeInDOM: function() {
      return {compare: function(actual) { return {pass: $.contains(document.documentElement, $(actual)[0])}; }};
    },
    toBeVisible: function() {
      return {compare: function(actual) { return {pass: $(actual).is(':visible')}; }};
    }
  });
});
