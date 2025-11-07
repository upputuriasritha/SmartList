sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/odata/ODataModel",
  "sap/m/MessageToast",
  "sap/m/MessageBox"
], function (Controller, ODataModel, MessageToast, MessageBox) {
  "use strict";

  return Controller.extend("ui5.trail.smartlist.controller.View1", {

    onItemPress: function (oEvent) {
            // Get the pressed item
            var oItem = oEvent.getSource();
            var oContext = oItem.getBindingContext();
 
            if (!oContext) {
                return;
            }
 
            // Encode the path for routing
            var sPath = oContext.getPath().replace(/\//g, "%2F");
 
            // Navigate to Detail view
            var oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("detail", {
                productPath: sPath
            });
        }
  });
});
