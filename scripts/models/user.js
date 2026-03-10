'use strict';

maisonVert.Models.UserModel = Backbone.Model.extend({
  defaults: {
    prenom: '',
    genre: '',
    questions: {},
    progress: 0,
    currentPlace: ''
  },
  urlRoot: "/",
  initialize: function() {}
});
