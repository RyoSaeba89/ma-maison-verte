'use strict';

maisonVert.Models.AnswersModel = Backbone.Model.extend({
  defaults: {
    id: null,
    category: null,
    valide: false
  },
  initialize: function() {
    console.log("Answer INIT");
  }
});
