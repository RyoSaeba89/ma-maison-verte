'use strict';

maisonVert.Models.QuestionModel = Backbone.Model.extend({
  defaults: {
    id: null,
    title: null,
    category: null,
    reponse1: null,
    reponse2: null,
    reponse3: null,
    valide: null
  },
  initialize: function() {
    console.log("Question INIT");
  }
});
