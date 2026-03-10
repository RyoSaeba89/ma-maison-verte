'use strict';

maisonVert.Views.BravoView = Backbone.View.extend({
  template: JST['app/scripts/templates/bravo.ejs'],
  el: '#todo-app',
  variables: {},
  initialize: function() {
    this.variables = {};
    this.variables.totalUser = maisonVert.options.totalUser;
    this.variables.prenom = maisonVert.user.get("prenom");
    this.variables.genre = maisonVert.user.get("genre");
    this.variables.progress = maisonVert.user.get("progress");
    this.variables.progress2 = 0;
    this.variables.progress3 = 0;
    this.variables.progress4 = 0;

    if (maisonVert.options.totalUser >= 2) {
      this.variables.prenom2 = maisonVert.user2.get("prenom");
      this.variables.genre2 = maisonVert.user2.get("genre");
      this.variables.progress2 = maisonVert.user2.get("progress");
    }
    if (maisonVert.options.totalUser >= 3) {
      this.variables.prenom3 = maisonVert.user3.get("prenom");
      this.variables.genre3 = maisonVert.user3.get("genre");
      this.variables.progress3 = maisonVert.user3.get("progress");
    }
    if (maisonVert.options.totalUser >= 4) {
      this.variables.prenom4 = maisonVert.user4.get("prenom");
      this.variables.genre4 = maisonVert.user4.get("genre");
      this.variables.progress4 = maisonVert.user4.get("progress");
    }

    this.render();

    var $gsapBravo = $('.gsap-bravo');
    TweenMax.staggerFrom($gsapBravo, 1, {y: 100, opacity: 0, delay: 0.3, ease: Back.easeOut, yoyo: true}, 0.4);
  },
  render: function() {
    this.$el.html(this.template(this.variables));
  }
});
