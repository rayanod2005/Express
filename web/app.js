var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var indexRouter = require('./routes/index');


var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// Monday to Friday from 9am to 2pm
const START_HOUR = 9;
const END_HOUR = 17;
const START_DAY = 1; 
const END_DAY = 5;
app.use(function (req, res, next) {
const date = new Date();
  const day = date.getDay();
  const hour = date.getHours();
  console.log(`Day: ${day}, Hour: ${hour}`);
  if (day >= START_DAY && day <= END_DAY && hour >= START_HOUR && hour < END_HOUR) {
    return next();
  } else {
    return res.status(503).send('L\'application n\'est pas disponible en dehors des heures de bureau.');
  }
});

app.use('/', indexRouter);


// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});
// web application aviaiable during working hours



module.exports = app;