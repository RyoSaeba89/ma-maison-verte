'use strict';

maisonVert.Views.UserView = Backbone.View.extend({
  el: '#todo-app',
  template: JST['app/scripts/templates/user.ejs'],
  genre: null,
  prenom: null,
  initialize: function() {
    this.render();
    var $gsapLogin = $('.gsap-login');
    TweenMax.staggerFrom($gsapLogin, 1, {y: 100, opacity: 0, delay: 0.3, ease: Back.easeOut, yoyo: true}, 0.4);
  },
  events: {
    "click .play-a": "createUser",
    "click .add-a": "addUser",
    "click .login-girl": "chooseGirl",
    "click .login-boy": "chooseBoy",
    "focus .user-name": "choosePrenom",
    "mouseover .login-button": "buttonHover",
    "mouseout .login-button": "buttonHovere",
    "mouseover .add-button": "addHover",
    "mouseout .add-button": "addHovere"
  },
  render: function() {
    this.$el.html(this.template());
  },
  chooseGirl: function(event) {
    TweenMax.to($('.login-boy'), 1.5, {css: {borderColor: "rgba(255, 255, 255, 0.0)"}, ease: Back.easeOut});
    TweenMax.to($('.login-girl'), 2, {css: {borderColor: "rgba(255, 255, 255, 1)"}, ease: Back.easeOut});
    this.genre = 'girl';
  },
  chooseBoy: function(event) {
    TweenMax.to($('.login-girl'), 1.5, {css: {borderColor: "rgba(255, 255, 255, 0.0)"}, ease: Back.easeOut});
    TweenMax.to($('.login-boy'), 2, {css: {borderColor: "rgba(255, 255, 255, 1)"}, ease: Back.easeOut});
    this.genre = 'boy';
  },
  choosePrenom: function(event) {
    TweenMax.to(this.$('.user-name'), 1, {css: {border: "0px solid #ffffff"}, ease: Back.easeOut});
  },
  navigate: function() {
    console.log("hello");
    Backbone.history.navigate("map", {trigger: true});
  },
  navigateAdd: function() {
    console.log("hello");
    Backbone.history.navigate("loginb", {trigger: true});
  },
  addHover: function(event) {
    var $gsapHome = $('.add-button');
    TweenMax.to($gsapHome, 2, {css: {backgroundColor: "#FFFFFF", color: "#92CD4A"}, ease: Back.easeOut});
  },
  addHovere: function(event) {
    var $gsapHome = $('.add-button');
    TweenMax.to($gsapHome, 2, {css: {backgroundColor: "#92CD4A", color: "#FFFFFF"}, ease: Back.easeOut});
  },
  buttonHover: function(event) {
    var $gsapHome = $('.login-button');
    TweenMax.to($gsapHome, 2, {css: {backgroundColor: "#FFFFFF", color: "#92CD4A"}, ease: Back.easeOut});
  },
  buttonHovere: function(event) {
    var $gsapHome = $('.login-button');
    TweenMax.to($gsapHome, 2, {css: {backgroundColor: "#92CD4A", color: "#FFFFFF"}, ease: Back.easeOut});
  },
  createUserBefore: function(event) {
    if (event.keyCode === 13) {
      $('.login-button').trigger('click');
    }
  },
  createUser: function(event) {
    event.preventDefault();
    if (this.genre === null) {
      TweenMax.to(this.$('.login-girl'), 2, {css: {borderColor: "#D35400"}, ease: Back.easeOut});
      TweenMax.to(this.$('.login-boy'), 2, {css: {borderColor: "#D35400"}, ease: Back.easeOut});
    }
    this.prenom = this.$('.user-name').val().trim();
    if (this.prenom === '') {
      TweenMax.to(this.$('.user-name'), 1, {css: {border: "2px solid #D35400"}, ease: Back.easeOut});
    }
    if (this.genre != null && this.prenom != null && this.prenom !== '') {
      maisonVert.options.totalUser = 1;
      maisonVert.user.set("prenom", this.prenom);
      maisonVert.user.set("genre", this.genre);
      this.$('.user-name').val('');
      var $gsapLogin = $('.gsap-login');
      TweenMax.staggerTo($gsapLogin, 0.8, {y: -100, opacity: 0, delay: 0.3, ease: Back.easeOut}, 0.2, this.navigate);
    }
  },
  addUser: function(event) {
    event.preventDefault();
    console.log("A");
    if (this.genre === null) {
      TweenMax.to(this.$('.login-girl'), 2, {css: {borderColor: "#D35400"}, ease: Back.easeOut});
      TweenMax.to(this.$('.login-boy'), 2, {css: {borderColor: "#D35400"}, ease: Back.easeOut});
    }
    this.prenom = this.$('.user-name').val().trim();
    if (this.prenom === '') {
      TweenMax.to(this.$('.user-name'), 1, {css: {border: "2px solid #D35400"}, ease: Back.easeOut});
    }
    if (this.genre != null && this.prenom != null && this.prenom !== '') {
      maisonVert.options.totalUser = 1;
      maisonVert.user.set("prenom", this.prenom);
      maisonVert.user.set("genre", this.genre);
      this.$('.user-name').val('');
      var $gsapLogin = $('.gsap-login');
      TweenMax.staggerTo($gsapLogin, 0.8, {y: -100, opacity: 0, delay: 0.3, ease: Back.easeOut}, 0.2, this.navigateAdd);
    }
  }
});
