'use strict';

maisonVert.Views.MapView = Backbone.View.extend({
  el: '#todo-app',
  template: JST['app/scripts/templates/map.ejs'],
  variables: {},
  place: null,
  events: {
    "click .square-forest": "goPlace",
    "click .square-city": "goPlace",
    "click .square-doctor": "goPlace",
    "click .square-government": "goPlace"
  },
  initialize: function() {
    _.bindAll(this, 'navigate');
    this.variables = {};

    this.variables.totalUser = maisonVert.options.totalUser;
    this.variables.currentUser = maisonVert.options.currentUser;

    if (maisonVert.questions.where({category: 'forest'}).length === 0) {
      this.variables.forestLock = true;
    } else {
      this.variables.forestLock = false;
    }
    if (maisonVert.questions.where({category: 'government'}).length === 0) {
      this.variables.governmentLock = true;
    } else {
      this.variables.governmentLock = false;
    }
    if (maisonVert.questions.where({category: 'doctor'}).length === 0) {
      this.variables.doctorLock = true;
    } else {
      this.variables.doctorLock = false;
    }
    if (maisonVert.questions.where({category: 'city'}).length === 0) {
      this.variables.cityLock = true;
    } else {
      this.variables.cityLock = false;
    }

    if (maisonVert.options.totalUser >= 1) {
      this.variables.prenom = maisonVert.user.get("prenom");
      this.variables.genre = maisonVert.user.get("genre");
      if (maisonVert.options.totalUser >= 2) {
        this.variables.prenom2 = maisonVert.user2.get("prenom");
        this.variables.genre2 = maisonVert.user2.get("genre");
      }
      if (maisonVert.options.totalUser >= 3) {
        this.variables.prenom3 = maisonVert.user3.get("prenom");
        this.variables.genre3 = maisonVert.user3.get("genre");
      }
      if (maisonVert.options.totalUser >= 4) {
        this.variables.prenom4 = maisonVert.user4.get("prenom");
        this.variables.genre4 = maisonVert.user4.get("genre");
      }
    }

    if (maisonVert.options.currentUser === 1) {
      this.variables.scoreForest = maisonVert.answers.where({category: "forest", valide: true}).length;
      this.variables.scoreCity = maisonVert.answers.where({category: "city", valide: true}).length;
      this.variables.scoreDoctor = maisonVert.answers.where({category: "doctor", valide: true}).length;
      this.variables.scoreGovernment = maisonVert.answers.where({category: "government", valide: true}).length;
    }
    if (maisonVert.options.currentUser === 2) {
      this.variables.scoreForest = maisonVert.answers2.where({category: "forest", valide: true}).length;
      this.variables.scoreCity = maisonVert.answers2.where({category: "city", valide: true}).length;
      this.variables.scoreDoctor = maisonVert.answers2.where({category: "doctor", valide: true}).length;
      this.variables.scoreGovernment = maisonVert.answers2.where({category: "government", valide: true}).length;
    }
    if (maisonVert.options.currentUser === 3) {
      this.variables.scoreForest = maisonVert.answers3.where({category: "forest", valide: true}).length;
      this.variables.scoreCity = maisonVert.answers3.where({category: "city", valide: true}).length;
      this.variables.scoreDoctor = maisonVert.answers3.where({category: "doctor", valide: true}).length;
      this.variables.scoreGovernment = maisonVert.answers3.where({category: "government", valide: true}).length;
    }
    if (maisonVert.options.currentUser === 4) {
      this.variables.scoreForest = maisonVert.answers4.where({category: "forest", valide: true}).length;
      this.variables.scoreCity = maisonVert.answers4.where({category: "city", valide: true}).length;
      this.variables.scoreDoctor = maisonVert.answers4.where({category: "doctor", valide: true}).length;
      this.variables.scoreGovernment = maisonVert.answers4.where({category: "government", valide: true}).length;
    }

    if (this.variables.scoreForest === 5) {
      this.variables.forestLock = true;
    }
    if (this.variables.scoreCity === 5) {
      this.variables.cityLock = true;
    }
    if (this.variables.scoreDoctor === 5) {
      this.variables.doctorLock = true;
    }
    if (this.variables.scoreGovernment === 5) {
      this.variables.governmentLock = true;
    }

    var totalQuestions = maisonVert.options.totalForest + maisonVert.options.totalCity + maisonVert.options.totalDoctor + maisonVert.options.totalGovernment;
    console.log(this.variables.scoreForest + " | " + this.variables.scoreCity + " | " + this.variables.scoreDoctor + " | " + this.variables.scoreGovernment);

    this.variables.scoreForest = this.variables.scoreForest + " / 5";
    this.variables.scoreCity = this.variables.scoreCity + " / 5";
    this.variables.scoreDoctor = this.variables.scoreDoctor + " / 5";
    this.variables.scoreGovernment = this.variables.scoreGovernment + " / 5";

    this.render();
    this.$(".progress-user").css("width", 20 * 1 + "px");

    var $gsapHouse = $('.gsap-house');
    TweenMax.staggerFrom($gsapHouse, 0.9, {y: 100, opacity: 0, delay: 0.1, ease: Back.easeOut, yoyo: true}, 0.1);

    var $gsapPlace = $('.gsap-place');
    TweenMax.staggerFrom($gsapPlace, 2, {y: 100, opacity: 0, delay: 0.5, ease: Back.easeOut, yoyo: true}, 0.4, this.showPlaces);
  },
  showPlaces: function() {
    // Note: original used jquery.parallax (jQuery plugin) which is different from
    // Wagerfield's Parallax.js. The standalone version breaks float layout.
    // Parallax effect disabled until the correct plugin is sourced.
  },
  render: function() {
    this.$el.html(this.template(this.variables));
  },
  bravo: function() {
    Backbone.history.navigate("bravo", {trigger: true});
  },
  navigate: function() {
    console.log("hello");
    Backbone.history.navigate("map", {trigger: true});
    if (this.place === 'square-forest') {
      Backbone.history.navigate("forest", {trigger: true});
    } else if (this.place === 'square-city') {
      Backbone.history.navigate("city", {trigger: true});
    } else if (this.place === 'square-doctor') {
      Backbone.history.navigate("doctor", {trigger: true});
    } else {
      Backbone.history.navigate("government", {trigger: true});
    }
  },
  goPlace: function(event) {
    this.place = event.currentTarget.className.split(" ")[0];
    console.log(this.place);

    var goNextPlace = false;
    console.log("##################");
    console.log("goNextPlace : " + goNextPlace);

    if (this.place === 'square-forest' && this.variables.forestLock === true) {
      console.log("Forest NEXT");
      goNextPlace = false;
    } else if (this.place === 'square-city' && this.variables.cityLock === true) {
      goNextPlace = false;
    } else if (this.place === 'square-doctor' && this.variables.doctorLock === true) {
      goNextPlace = false;
    } else if (this.place === 'square-government' && this.variables.governmentLock === true) {
      goNextPlace = false;
    } else {
      console.log("ELSE NEXT");
      goNextPlace = true;
    }

    if (goNextPlace === true) {
      var $gsapHouse = $('.gsap-house');
      TweenMax.staggerTo($gsapHouse, 0.6, {y: 100, opacity: 0, delay: 0.1, ease: Back.easeIn, yoyo: true}, 0.15);

      var $gsapPlace = $('.gsap-place');
      TweenMax.staggerTo($gsapPlace, 0.6, {y: 100, opacity: 0, delay: 0.2, ease: Back.easeIn, yoyo: true}, 0.15, this.navigate);
    }
  }
});
