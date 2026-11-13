```csharp
 PoNo = (dtoTrnPoH.PARTY_PO_NO != null ? 
                    (
                    dtoTrnPoH.PARTY_PO_NO.Length == 18 && long.TryParse(dtoTrnPoH.PARTY_PO_NO, out result) == true ? 
                        dtoTrnPoH.PARTY_PO_NO.Substring(dtoTrnPoH.PARTY_PO_NO.Length - 6) 
                    : dtoTrnPoH.PARTY_PO_NO) 
        : ""),
  PoAmendNo = dtoTrnPoH.PARTY_PO_AMEND_NO, 
```  