'use strict';

maisonVert.Views.HomeView = Backbone.View.extend({
  el: '#todo-app',
  template: JST['app/scripts/templates/home.ejs'],
  initialize: function() {
    this.render();
    var $gsapHome = $('.gsap-home');
    TweenMax.staggerFrom($gsapHome, 1, {y: 100, opacity: 0, delay: 0.3, ease: Back.easeOut, yoyo: true}, 0.4);
  },
  events: {
    "click .home-button": "goLogin",
    "mouseover .home-button": "buttonHover",
    "mouseout .home-button": "buttonHovere"
  },
  render: function() {
    this.$el.html(this.template());
  },
  navigate: function() {
    console.log("hello");
    Backbone.history.navigate("login", {trigger: true});
  },
  goLogin: function(event) {
    event.preventDefault();
    var $gsapHome = $('.gsap-home');
    TweenMax.staggerTo($gsapHome, 0.8, {y: -100, opacity: 0, delay: 0.3, ease: Back.easeIn}, 0.2, this.navigate);
  },
  buttonHover: function(event) {
    var $gsapHome = $('.home-button');
    TweenMax.to($gsapHome, 2, {css: {backgroundColor: "#FFFFFF", color: "#92CD4A"}, ease: Back.easeOut});
  },
  buttonHovere: function(event) {
    var $gsapHome = $('.home-button');
    TweenMax.to($gsapHome, 2, {css: {backgroundColor: "#92CD4A", color: "#FFFFFF"}, ease: Back.easeOut});
  }
});
