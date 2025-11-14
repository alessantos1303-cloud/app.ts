var express = require('express'),
    mongoose = require('mongooose'),
    bodyParser = require('body-parser');

var db = mongoose.connect('mongodb://localhost/bookAPI');

var Book = require('./models/bookModel');
var app = express();

var port = process.env.PORT || 3000;
app.use(bodyParser.json);
app.use(bodyParser.urlencoded({extended: true}));

app.get('/',function(req, res){
  req.send('Welcome to my app');
});

app.listen(port, function(){
  console.log('Running on PORT'+port);
});

//Api Routing

var bookRouter = express.Router();
// Filtering using genre
bookRouter.route('/Books')
  .get(function(req, res){
    //var query= req.query;
    var query= {};
    if(req.query.genre) {
      query.genre = req.query.genre;
    }
    Book.find(query, function(err, books){
      if(err)
       res.status(500).send(err);
        else 
        res.json(books);
    });
  });
app.use('/api', bookRouter);

//Find my Id

bookRouter.route('/Books/:bookId')
  .get(function(req,res){
    Book.findById(req.params.bookId, function(err, book){
      if(err)
      res.status(500).send(err);
      else
      res.json(book);
    });
  });

//Data Posting

bookRouter.route('/Books/:bookId')
  .post(function(req,res){
    var book = new Book(req.body);
    //console.log(book);
    book.save();
    res.status(201).send(book);

  })
  .get(function(req,res){
    Book.findById(req.params.bookId, function(err, book){
      if(err)
      res.status(500).send(err);
      else
      res.json(book);
    });
  });






