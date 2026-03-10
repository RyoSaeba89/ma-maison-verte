'use strict';

maisonVert.Collections.AnswersCollection = Backbone.Collection.extend({
  model: maisonVert.Models.AnswersModel,
  initialize: function() {
    console.log("Answers Colleciton INIT");
  }
});
