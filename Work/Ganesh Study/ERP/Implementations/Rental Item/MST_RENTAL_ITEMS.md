## By Dal
```csharp
public static IMstRentalItem _dalMstRentalItem;
```  
```csharp
_dalMstRentalItem = new DALMstRentalItem();
```  
```csharp
DTOMstRentalItem dtoMst = _dalMstRentalItem.GetExisting(iDtoObj.MATERIAL_CODE);
```   

## By Business
```csharp
public static async Task<List<MatIPurchase>> GetRentalTrnNoData(Int64 TrnNo)
{
    try
    {
        ITrnMatIPurchase _dalTrnMatIPurchase = new DALTrnMatIPurchase();
        List<MatIPurchase> lstMatI = new List<MatIPurchase>();
        List<DTOTrnMatIPurchase> lstDto = await Task.Run(() => { return _dalTrnMatIPurchase.GetTrnNoData(TrnNo); });
        if (lstDto != null)
        {
            List<int> lstMat = lstDto.Select(obj => obj.MATERIAL_CODE).Distinct().ToList();
            List<RentalItem> LstRentalItem = await RentalItem.GetAllAsync();
            lstMatI = (
                from dtoObj in lstDto

                join objRentalItem in LstRentalItem
                on dtoObj.MATERIAL_CODE equals objRentalItem.ItemCode

                select new MatIPurchase {
                    TrnNo = dtoObj.TRN_NO,
                    SrNo = dtoObj.SR_NO,
                    TrnSubType = dtoObj.TRN_SUB_TYPE,
                    DocType = dtoObj.DOC_TYPE,
                    TrnDate = DateUtility.getFormatedDate(dtoObj.TRN_DATE, 0),
                    UnitCode = dtoObj.UNIT_CODE,
                    PoNo = dtoObj.PO_NO,
                    PoSrNo = dtoObj.PO_SR_NO,
                    PoDate = DateUtility.getFormatedDate(dtoObj.PO_DATE, 0),
                    GlAcNo = dtoObj.GL_ACNO,
                    SubGlAcNo = dtoObj.SUB_GL_ACNO,
                    Amount = dtoObj.AMOUNT,
                    MaterialName = objRentalItem.Material_Name,
                    MaterialCode = dtoObj.MATERIAL_CODE,
                    Rate = dtoObj.RATE,
                    RatePer = dtoObj.RATE_PER,
                    MaterialUom = objRentalItem.UOM,
                    Quantity = dtoObj.QUANTITY,
                    CastingWt = dtoObj.CASTING_WEIGHT,
                    RatePerKg = dtoObj.RATE_PER_KG,
                    PendQuantity = dtoObj.PEND_QUANTITY,
                    HsnCode = dtoObj.HSN_CODE,
                    Remark = dtoObj.REMARK,
                    StatusCode = dtoObj.STATUS_CODE,
                    OldRate = dtoObj.OLD_RATE,
                    NewRate = dtoObj.NEW_RATE,
                    Amount1 = dtoObj.AMOUNT1
                }).ToList();
        }

        return lstMatI;
    }
    catch (Exception ex)
    {
        throw ex;
    }
}
```  
```csharp
List<PoMaterialI> PoMati = 
                        dtoTrnPoH.EMP_CODE1 == 1 
                        ? PoMaterialI.GetTrnRentalMaterialData(TrnNo, AmendNo) 
                        : PoMaterialI.GetTrnMaterialData(TrnNo, AmendNo);
```  

```csharp
List<PoMaterialI> matIList = dtoTrnPoH.REF_TRN_NO.ToString().Length > 0
            ? await PoMaterialI.GetRentalMatDataForServiceOrder(TrnNo, AmendNo)
            : PoMaterialI.GetTrnMaterialData(TrnNo, AmendNo);
```  