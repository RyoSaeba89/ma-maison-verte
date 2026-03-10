'use strict';

maisonVert.Routers.UserRouter = Backbone.Router.extend({
  initialize: function(options) {
    Backbone.Router.prototype.initialize.call(this, options);
  },
  routes: {
    "": "welcome",
    "login": "login",
    "loginb": "loginb",
    "loginc": "loginc",
    "logind": "logind",
    "map": "map",
    "forest": "forest",
    "city": "city",
    "doctor": "doctor",
    "government": "government",
    "bravo": "bravo"
  },
  welcome: function() {
    new maisonVert.Views.HomeView();
    maisonVert.options.root = true;
  },
  login: function() {
    if (maisonVert.options.root === false) {
      Backbone.history.navigate("/", {trigger: true});
    } else {
      new maisonVert.Views.UserView();
    }
  },
  loginb: function() {
    if (maisonVert.options.root === false) {
      Backbone.history.navigate("/", {trigger: true});
    } else {
      new maisonVert.Views.UserbView();
    }
  },
  loginc: function() {
    if (maisonVert.options.root === false) {
      Backbone.history.navigate("/", {trigger: true});
    } else {
      new maisonVert.Views.UsercView();
    }
  },
  logind: function() {
    if (maisonVert.options.root === false) {
      Backbone.history.navigate("/", {trigger: true});
    } else {
      new maisonVert.Views.UserdView();
    }
  },
  map: function() {
    if (maisonVert.options.root === false) {
      Backbone.history.navigate("/", {trigger: true});
    } else {
      new maisonVert.Views.MapView();
    }
  },
  forest: function() {
    if (maisonVert.options.root === false) {
      Backbone.history.navigate("/", {trigger: true});
    } else {
      maisonVert.user.set('currentPlace', 'forest');
      new maisonVert.Views.PlaceView();
    }
  },
  city: function() {
    if (maisonVert.options.root === false) {
      Backbone.history.navigate("/", {trigger: true});
    } else {
      maisonVert.user.set('currentPlace', 'city');
      new maisonVert.Views.PlaceView();
    }
  },
  doctor: function() {
    if (maisonVert.options.root === false) {
      Backbone.history.navigate("/", {trigger: true});
    } else {
      maisonVert.user.set('currentPlace', 'doctor');
      new maisonVert.Views.PlaceView();
    }
  },
  government: function() {
    if (maisonVert.options.root === false) {
      Backbone.history.navigate("/", {trigger: true});
    } else {
      maisonVert.user.set('currentPlace', 'government');
      new maisonVert.Views.PlaceView();
    }
  },
  bravo: function() {
    if (maisonVert.options.root === false) {
      Backbone.history.navigate("/", {trigger: true});
    } else {
      new maisonVert.Views.BravoView();
    }
  }
});
