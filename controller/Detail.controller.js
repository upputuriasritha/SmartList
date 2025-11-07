sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/m/MessageToast",
  "sap/m/MessageBox"
], function (Controller, MessageToast,MessageBox) {
  "use strict";

  return Controller.extend("ui5.trail.smartlist.controller.Detail", {
    onInit: function () {
            const oRouter = this.getOwnerComponent().getRouter();
            oRouter.getRoute("detail").attachPatternMatched(this._onRouteMatched, this);
        },
 
        _onRouteMatched: function (oEvent) {
            this.getView().bindElement({
                path: oEvent.getParameter("arguments").productPath.replace(/%2F/g, '/')
            });
        },

        // Navigation back logic
        onNavBack: function (oEvent) {
            const oHistory =sap.ui.core.routing. History.getInstance();
            const sPreviousHash = oHistory.getPreviousHash();
            if (sPreviousHash !== undefined) {
                window.history.go(-1);
            } else {
                this.getOwnerComponent().getRouter().navTo("overview", {}, true);
            }
        },
 
       
       
        onCreatePress: function (oEvent) {
            // const oModel = this.getView().getModel();
            // const oData = this._getFormData();
            const sPath = "/Products";
      var oCreateModel = oEvent.getSource().getModel();
      var oContextPath = oEvent.getSource().getBindingContext().getPath();
      var oCreateData = oCreateModel.getProperty(oContextPath);
      var sId = "/Products(" + oCreateData.ID + ")" ;
            oCreateModel.read(sId, {
                success: function () {
                    MessageBox.error("Product ID already exists. Please provide a unique ID.");
                },
                error: function () {
                   
                    oCreateModel.create( sPath,oCreateData, {
                        success: function () {
                            MessageToast.show("Product created successfully!");
                            oCreateModel.refresh(true);
                        },
                        error: function (oError) {
                            MessageBox.error("Error creating product: " + oError.message);
                        }
                    });
                }
            });
        },
 
       
        onUpdatePress: function (oEvent) {
            // const oModel = this.getView().getModel();
            // const oData = this._getFormData();
            // // const sPath = "/Products(" + oData.ID + ")";
            // const sPath = oModel.createKey("/Products",{
            //     ID: "0",
            // }
            // );
 
            // const sPath = "/Products";
      var oCreateModel = oEvent.getSource().getModel();
      var oContextPath = oEvent.getSource().getBindingContext().getPath();
      var oCreateData = oCreateModel.getProperty(oContextPath);
      var sId = "/Products(" + oCreateData.ID + ")" ;
            oCreateModel.update(sId, oCreateData, {
                success: function () {
                    MessageToast.show("Product updated successfully!");
                    oModel.refresh(true);
                },
                error: function (oError) {
                    MessageBox.error("Error updating product: " + oError.message);
                }
            });
        },
 
       
        onDeletePress: function () {
            const oModel = this.getView().getModel();
            const sId = this.byId("sfId").getValue();
            const sPath = "/Products(" + sId + ")";
 
            MessageBox.confirm("Are you sure you want to delete this product?", {
                onClose: function (oAction) {
                    if (oAction === MessageBox.Action.OK) {
                        oModel.remove(sPath, {
                            success: function () {
                                MessageToast.show("Product deleted successfully!");
                                oModel.refresh(true);
                            },
                            error: function (oError) {
                                MessageBox.error("Error deleting product: " + oError.message);
                            }
                        });
                    }
                }
            });
        }
   
  });
});
