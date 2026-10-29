// These integration specs share state and run in their declared order.
jasmine.getEnv().configure({random: false});
var specResults = [];
jasmine.getEnv().addReporter({
  specDone: function(result) {
    specResults.push({name: result.fullName, status: result.status, failures: result.failedExpectations});
  },
  jasmineDone: function(result) {
    window.testResult = {status: result.overallStatus, failures: result.failedExpectations, specs: specResults};
  }
});
