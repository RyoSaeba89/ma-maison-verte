'use strict';

maisonVert.Views.PlaceView = Backbone.View.extend({
  el: '#todo-app',
  template: JST['app/scripts/templates/place.ejs'],
  variables: {},
  theQuestion: {},
  theQuestions: {},
  currentTemp: null,
  goforther: true,
  initialize: function() {
    _.bindAll(this, 'initialize', 'vraiMap', 'navigate');
    this.variables = {};
    this.theQuestions = maisonVert.questions.where({category: maisonVert.user.get('currentPlace')});
    this.theQuestion = _.sample(this.theQuestions);

    this.variables.current = maisonVert.options.currentUser;
    this.variables.id = this.theQuestion.get("id");
    this.variables.category = this.theQuestion.get("category");
    this.variables.question = this.theQuestion.get("title");
    this.variables.reponse1 = this.theQuestion.get("reponse1");
    this.variables.reponse2 = this.theQuestion.get("reponse2");

    if (this.theQuestion.get("reponse3") === null) {
      this.template = JST['app/scripts/templates/place2.ejs'];
    } else {
      this.variables.reponse3 = this.theQuestion.get("reponse3");
    }

    this.variables.valide = this.theQuestion.get("valide");
    this.variables.progress = maisonVert.user.get("progress");

    if (maisonVert.options.currentUser === 1) {
      this.variables.prenom = maisonVert.user.get("prenom");
      this.variables.genre = maisonVert.user.get("genre");
    }
    if (maisonVert.options.currentUser === 2) {
      this.variables.prenom = maisonVert.user2.get("prenom");
      this.variables.genre = maisonVert.user2.get("genre");
    }
    if (maisonVert.options.currentUser === 3) {
      this.variables.prenom = maisonVert.user3.get("prenom");
      this.variables.genre = maisonVert.user3.get("genre");
    }
    if (maisonVert.options.currentUser === 4) {
      this.variables.prenom = maisonVert.user4.get("prenom");
      this.variables.genre = maisonVert.user4.get("genre");
    }

    this.render();
    this.$(".user-page-progression").css("width", this.variables.progress * 1 + "px");

    var $gsapTitle = $('.gsap-title');
    var $gsapQuestion = $('.gsap-question');
    var $gsapPosition = $('.gsap-position');
    TweenMax.from($gsapTitle, 1, {y: 100, opacity: 0, delay: 0.1, yoyo: true, ease: Back.easeOut});
    TweenMax.staggerFrom($gsapQuestion, 1, {y: 100, opacity: 0, delay: 0.55, yoyo: true, ease: Back.easeOut}, 0.4);
    TweenMax.from($gsapPosition, 0.8, {y: 100, opacity: 0, delay: 1.4, yoyo: true, ease: Back.easeOut});
  },
  events: {
    "click .bloc-question": "chooseQuestion"
  },
  render: function() {
    this.$el.html(this.template(this.variables));
  },
  chooseQuestion: function(event) {
    var magicKey, choix;
    if (this.goforther === true) {
      this.goforther = false;
      console.log(event);
      choix = "#" + event.currentTarget.id;

      this.currentTemp = maisonVert.options.currentUser;

      if (this.$(choix).hasClass("valide")) {
        TweenMax.to($(".valide"), 0.8, {css: {backgroundColor: "#2CC36B", border: "3px solid #2CC36B"}, yoyo: true, ease: Back.easeOut});
        TweenMax.to($(".valide p"), 0.9, {color: "#ffffff", yoyo: true, ease: Back.easeOut});

        if (maisonVert.options.currentUser === 1) {
          maisonVert.answers.add({id: this.theQuestion.get("id"), category: this.theQuestion.get("category"), valide: true});
          console.log("Answer to 1");
        } else if (maisonVert.options.currentUser === 2) {
          maisonVert.answers2.add({id: this.theQuestion.get("id"), category: this.theQuestion.get("category"), valide: true});
          console.log("Answer to 2");
        } else if (maisonVert.options.currentUser === 3) {
          maisonVert.answers3.add({id: this.theQuestion.get("id"), category: this.theQuestion.get("category"), valide: true});
          console.log("Answer to 3");
        } else if (maisonVert.options.currentUser === 4) {
          maisonVert.answers4.add({id: this.theQuestion.get("id"), category: this.theQuestion.get("category"), valide: true});
          console.log("Answer to 4");
        }

        magicKey = 0;
        if (maisonVert.options.currentUser === 1 && maisonVert.options.totalUser >= 2) {
          console.log("1 Switch 2");
          magicKey = 2;
        } else if (maisonVert.options.currentUser === 2 && maisonVert.options.totalUser >= 3) {
          console.log("2 Switch 3");
          magicKey = 3;
        } else if (maisonVert.options.currentUser === 3 && maisonVert.options.totalUser >= 4) {
          console.log("3 Switch 4");
          magicKey = 4;
        } else if (maisonVert.options.currentUser === 4) {
          console.log("4 Switch 1");
          magicKey = 1;
        } else {
          console.log("* Switch 1");
          magicKey = 1;
        }

        maisonVert.options.currentUser = magicKey;
        console.log("------------------------------");
        maisonVert.questions.remove(this.theQuestion);
        _.delay(this.vraiMap, 1200);

      } else {
        TweenMax.to($(choix), 0.8, {css: {backgroundColor: "#E74C3C", border: "3px solid #E74C3C"}, yoyo: true, ease: Back.easeOut});
        TweenMax.to($(choix), 0.9, {color: "#ffffff", yoyo: true, ease: Back.easeOut});
        TweenMax.to($(".valide"), 0.8, {css: {backgroundColor: "#2CC36B", border: "3px solid #2CC36B"}, yoyo: true, ease: Back.easeOut});
        TweenMax.to($(".valide p"), 0.9, {color: "#ffffff", yoyo: true, ease: Back.easeOut});

        magicKey = 0;
        if (maisonVert.options.currentUser === 1 && maisonVert.options.totalUser >= 2) {
          console.log("1 Switch 2");
          magicKey = 2;
        } else if (maisonVert.options.currentUser === 2 && maisonVert.options.totalUser >= 3) {
          console.log("2 Switch 3");
          magicKey = 3;
        } else if (maisonVert.options.currentUser === 3 && maisonVert.options.totalUser >= 4) {
          console.log("3 Switch 4");
          magicKey = 4;
        } else if (maisonVert.options.currentUser === 4) {
          console.log("4 Switch 1");
          magicKey = 1;
        } else {
          console.log("* Switch 1");
          magicKey = 1;
        }

        maisonVert.options.currentUser = magicKey;
        maisonVert.answers.add({id: this.theQuestion.get("id"), category: this.theQuestion.get("category"), valide: false});
        maisonVert.questions.remove(this.theQuestion);
        _.delay(this.vraiMap, 1200);
      }
    }
  },
  vraiMap: function() {
    this.goforther = false;
    var $gsapTitle = $('.gsap-title');
    var $gsapQuestion = $('.gsap-question');
    var $gsapPosition = $('.gsap-position');
    TweenMax.to($gsapTitle, 0.6, {y: 100, opacity: 0, delay: 0.1, yoyo: true, ease: Back.easeIn});
    TweenMax.staggerTo($gsapQuestion, 0.6, {y: 100, opacity: 0, delay: 0.2, yoyo: true, ease: Back.easeIn}, 0.1);
    TweenMax.to($gsapPosition, 0.6, {y: 100, opacity: 0, delay: 0.6, yoyo: true, ease: Back.easeIn, onComplete: this.navigate});
  },
  fauxMap: function() {
    this.goforther = false;
    Backbone.history.navigate("map", {trigger: true});
  },
  navigate: function() {
    if (this.currentTemp === 1) {
      this.variables.scoreForest = maisonVert.answers.where({category: "forest", valide: true}).length;
      this.variables.scoreCity = maisonVert.answers.where({category: "city", valide: true}).length;
      this.variables.scoreDoctor = maisonVert.answers.where({category: "doctor", valide: true}).length;
      this.variables.scoreGovernment = maisonVert.answers.where({category: "government", valide: true}).length;
      maisonVert.user.set("progress", this.variables.scoreForest + this.variables.scoreCity + this.variables.scoreDoctor + this.variables.scoreGovernment);
    }
    if (this.currentTemp === 2) {
      this.variables.scoreForest = maisonVert.answers2.where({category: "forest", valide: true}).length;
      this.variables.scoreCity = maisonVert.answers2.where({category: "city", valide: true}).length;
      this.variables.scoreDoctor = maisonVert.answers2.where({category: "doctor", valide: true}).length;
      this.variables.scoreGovernment = maisonVert.answers2.where({category: "government", valide: true}).length;
      maisonVert.user2.set("progress", this.variables.scoreForest + this.variables.scoreCity + this.variables.scoreDoctor + this.variables.scoreGovernment);
    }
    if (this.currentTemp === 3) {
      this.variables.scoreForest = maisonVert.answers3.where({category: "forest", valide: true}).length;
      this.variables.scoreCity = maisonVert.answers3.where({category: "city", valide: true}).length;
      this.variables.scoreDoctor = maisonVert.answers3.where({category: "doctor", valide: true}).length;
      this.variables.scoreGovernment = maisonVert.answers3.where({category: "government", valide: true}).length;
      maisonVert.user3.set("progress", this.variables.scoreForest + this.variables.scoreCity + this.variables.scoreDoctor + this.variables.scoreGovernment);
    }
    if (this.currentTemp === 4) {
      this.variables.scoreForest = maisonVert.answers4.where({category: "forest", valide: true}).length;
      this.variables.scoreCity = maisonVert.answers4.where({category: "city", valide: true}).length;
      this.variables.scoreDoctor = maisonVert.answers4.where({category: "doctor", valide: true}).length;
      this.variables.scoreGovernment = maisonVert.answers4.where({category: "government", valide: true}).length;
      maisonVert.user4.set("progress", this.variables.scoreForest + this.variables.scoreCity + this.variables.scoreDoctor + this.variables.scoreGovernment);
    }

    if (this.variables.scoreForest === 5 && this.variables.scoreCity === 5 && this.variables.scoreDoctor === 5 && this.variables.scoreGovernment === 5) {
      Backbone.history.navigate("bravo", {trigger: true});
    } else if (maisonVert.options.timer === true) {
      Backbone.history.navigate("bravo", {trigger: true});
    } else if (maisonVert.questions.length === 0) {
      Backbone.history.navigate("bravo", {trigger: true});
    } else {
      Backbone.history.navigate("map", {trigger: true});
    }
  }
});
