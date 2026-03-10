'use strict';

maisonVert.Collections.QuestionCollection = Backbone.Collection.extend({
  model: maisonVert.Models.QuestionModel,
  initialize: function() {
    console.log("Question Colleciton INIT");
  }
});
