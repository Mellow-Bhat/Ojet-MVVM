define([
  'knockout',
  'jquery'
], function (ko, $) {

  function DashboardViewModel() {
    var self = this;

    // MODEL
    self.products = ko.observableArray([]);
    self.loading = ko.observable(true);

    // API CALL (multiple products)
    $.getJSON('https://dummyjson.com/products')
      .done(function (response) {
        self.products(response.products);
      })
      .fail(function (err) {
        console.error('API Error', err);
      })
      .always(function () {
        self.loading(false);
      });
  }

  return new DashboardViewModel();
});
