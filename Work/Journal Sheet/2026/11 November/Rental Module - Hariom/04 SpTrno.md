```csharp
public static async Task<List<PackingDetailsIBom>> GetTrnNoWiseData(Int64 TrnNo, int AmendNo)
{
    try
    {
        ITrnPackingDetailsIBom interfaceObj = new DALTrnPackingDetailsIBom();
        List<PackingDetailsIBom> lst = new List<PackingDetailsIBom>();

        List<DTOTrnPackingDetailsIBom> dtoList =
            interfaceObj.GetExisting(TrnNo, AmendNo);

        if (dtoList == null || dtoList.Count == 0)
        {
            return lst;
        }

        var distinctMaterialCodes = dtoList.Select(x => x.MATERIAL_CODE).Distinct().ToList();
        var materialCodes = distinctMaterialCodes.Where(x => x.ToString().Length == 10).ToList();
        var rentalCodes = distinctMaterialCodes.Where(x => x.ToString().Length == 8).ToList();

        Task<List<StockGroup>> stkgrpListTask = StockGroup.GetAllAsync();

        Task<List<MaterialsEntity>> matListTask = materialCodes.Count > 0
                                                ? MaterialsService.GetMaterialFillList(materialCodes)
                                                : Task.FromResult(new List<MaterialsEntity>());

        Task<List<RentalItem>> rentalItemTask = rentalCodes.Count > 0
                                                ? RentalItem.GetAllAsync()
                                                : Task.FromResult(new List<RentalItem>());

        await Task.WhenAll(matListTask, rentalItemTask, stkgrpListTask);

        List<MaterialsEntity> matList = await matListTask;
        List<RentalItem> LstRentalItem = await rentalItemTask;
        List<StockGroup> stkgrpList = await stkgrpListTask;

        var lprMaterialCodes = materialCodes.Concat(LstRentalItem.Where(x => rentalCodes.Contains(x.ItemCode)).Select(x => x.RefMatCode)).Where(x => !string.IsNullOrEmpty(x.ToString())).Distinct().ToList();

        var lprTasks = lprMaterialCodes.Select(code => LastPurchaseRate.GetLastPurchaseRate(code)).ToList();
        List<LastPurchaseRate> lprList = (await Task.WhenAll(lprTasks)).Where(x => x != null).ToList();

        lst = (
            from obj in dtoList

            join mat in matList
            on obj.MATERIAL_CODE equals mat.MaterialCode into matJoin
            from matObj in matJoin.DefaultIfEmpty()

            join rental in LstRentalItem
            on obj.MATERIAL_CODE equals rental.ItemCode into rentalJoin
            from rentalObj in rentalJoin.DefaultIfEmpty()

            join slg in stkgrpList
            on (obj.MATERIAL_CODE.ToString().Length == 10
                                        ? matObj.StockListGroup
                                        : rentalObj.StockListGroupCode)
            equals slg.StockGroupCcode into slgJoin
            from slgObj in slgJoin.DefaultIfEmpty()

            select new PackingDetailsIBom
            {
                TrnNo = obj.TRN_NO,
                SrNo = obj.SR_NO,
                TrnDate = obj.TRN_DATE,
                TrnSubType = obj.TRN_SUB_TYPE,
                AmendNo = obj.AMEND_NO,
                BomType = obj.BOM_TYPE,
                MaterialCode = obj.MATERIAL_CODE,
                Rate = obj.RATE,
                Quantity = obj.QUANTITY,
                StatusCode = obj.STATUS_CODE,

                MaterialName = (obj.MATERIAL_CODE.ToString().Length == 10)
                                                        ? matObj.MaterialName
                                                        : rentalObj.Material_Name,

                DrawingNo = (obj.MATERIAL_CODE.ToString().Length == 10)
                                                        ? matObj.DrawingNo
                                                        : rentalObj.DrawingNo,

                MaterialUOM = (obj.MATERIAL_CODE.ToString().Length == 10)
                                                        ? matObj.MaterialUom
                                                        : rentalObj.UOM,

                StockListGroupCode = (obj.MATERIAL_CODE.ToString().Length == 10)
                                                        ? matObj.StockListGroup
                                                        : rentalObj.StockListGroupCode,

                StockListGroupName = (slgObj != null) ? slgObj.LongName : null
            }
        ).ToList();

        return lst;
    }
    catch (Exception ex)
    {
        throw ex;
    }
}
```  
