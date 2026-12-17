                                        SELECT
                                            H.TRN_NO,
                                            H.TRN_AMEND_NO,
                                            CASE WHEN H.TRN_DATE >= '20170701' THEN
                                                'GST ' + CONVERT(varchar(20), H.DOC_TYPE) + ' ' +
                                                SUBSTRING(CONVERT(varchar(20), H.TRN_NO), 13, 6) + '-' +
                                                CONVERT(varchar(20), H.TRN_AMEND_NO)
                                            ELSE
                                                CONVERT(varchar(20), H.DOC_TYPE) + ' ' +
                                                SUBSTRING(CONVERT(varchar(20), H.TRN_NO), 13, 6) + '-' +
                                                CONVERT(varchar(20), H.TRN_AMEND_NO)
                                            END AS SALE_ORDER_NO,

                                            dbo.FUN_GETFORMATTEDDATE(H.TRN_DATE) AS TRN_DATE,
                                            I_O.MATERIAL_CODE,
                                            M.MATERIAL_NAME,
                                            M.UOM AS MATERIAL_UOM,
                                            ISNULL(I_O.TRN_NO,0) AS REF_TRN_NO,
                                            I_O.DISC_RATE,
                                            I_O.SR_NO AS REF_SR_NO,
                                            H.SUB_GL_ACNO,
                                            CONVERT(VARCHAR(30),H.SUB_GL_ACNO) + '|' +
                                            CONVERT(VARCHAR(30),GL2.GL_ACNO) AS SUB_GL_SUPP,
                                            H.SUB_GL_ACNO AS CUST_SUB_GL,
                                            GL.GL_ACNO CUST_GL_ACNO,
                                            GL.LONG_NAME AS CUSTOMER,
                                            H.SUB_GL_ACNO1,
                                            GL1.LONG_NAME AS CONSIGNEE,
                                            ISNULL(I_O.PO_QTY,0) OLD_QTY,
                                            ISNULL(I_O.PO_QTY,0) -
                                            ISNULL(MAT_I_SALE.SAL_QUANTITY,0) QTY,
                                            H.PO_TYPE,
                                            CONVERT(VARCHAR,H.PARTY_PO_NO) + '-' +
                                            CONVERT(VARCHAR,H.PARTY_PO_AMEND_NO) PARTY_PO_NO,
                                            DBO.FUN_GETFORMATTEDDATE(PARTY_PO_DATE) PARTY_PO_DATE

                                        FROM TRN_PO_H AS H

                                            INNER JOIN TRN_PO_MAT_I AS I_O
                                            ON H.TRN_NO = I_O.TRN_NO
                                            AND I_O.AMEND_NO = H.TRN_AMEND_NO

                                            INNER JOIN {MasterDbName}.dbo.MST_ACCT_SUB_GL AS GL
                                            ON GL.SUB_GL_ACNO = H.SUB_GL_ACNO

                                            LEFT OUTER JOIN {MasterDbName}.dbo.MST_ACCT_SUB_GL AS GL1
                                            ON GL1.SUB_GL_ACNO = H.SUB_GL_ACNO1

                                            INNER JOIN {MasterDbName}.dbo.MST_ACCT_SUB_GL AS GL2
                                            ON GL2.SUB_GL_ACNO = H.SUB_GL_ACNO

                                            INNER JOIN {MasterDbName}.dbo.MST_RENTAL_ITEM AS M
                                            ON I_O.MATERIAL_CODE = M.ITEM_CODE

                                            LEFT OUTER JOIN
                                            (
                                                SELECT
                                                    TRN_ACCT_MAT_H.PO_NO,
                                                    TRN_ACCT_MAT_H.PO_AMEND_NO,
                                                    TRN_MAT_I_SALE.MATERIAL_CODE,
                                                    SUM(ISNULL(TRN_MAT_I_SALE.QUANTITY,0)) SAL_QUANTITY

                                                FROM TRN_MAT_I_SALE

                                                INNER JOIN TRN_ACCT_MAT_H
                                                    ON TRN_MAT_I_SALE.TRN_NO = TRN_ACCT_MAT_H.TRN_NO

                                                WHERE
                                                    SUBSTRING(CONVERT(VARCHAR(20),TRN_MAT_I_SALE.TRN_NO),8,3) = '904'
                                                    AND TRN_MAT_I_SALE.TRN_SUB_TYPE IN (13)
                                                    AND LEN(TRN_ACCT_MAT_H.PO_NO) = 18
                                                    AND TRN_MAT_I_SALE.STATUS_CODE IN (0,101)

                                                GROUP BY
                                                    TRN_ACCT_MAT_H.PO_NO,
                                                    TRN_ACCT_MAT_H.PO_AMEND_NO,
                                                    TRN_MAT_I_SALE.MATERIAL_CODE

                                            ) MAT_I_SALE
                                            ON MAT_I_SALE.PO_NO = H.TRN_NO
                                            AND MAT_I_SALE.PO_AMEND_NO = H.TRN_AMEND_NO
                                            AND MAT_I_SALE.MATERIAL_CODE = I_O.MATERIAL_CODE

                                        WHERE
                                            SUBSTRING(CONVERT(VARCHAR(20),H.TRN_NO),8,3) = '901'
                                            AND H.TRN_SUB_TYPE IN (16)
                                            AND ISNULL(I_O.PO_QTY,0) - ISNULL(MAT_I_SALE.SAL_QUANTITY,0) > 0
                                            AND H.STATUS_CODE = 0
	                                        AND NOT EXISTS(
		                                        SELECT 1
		                                        FROM TRN_ACCT_MAT_H AS SAVED_H
		
		                                        INNER JOIN TRN_ACCT_MAT_I_EXCISE AS SAVED_MAT1
		                                        ON SAVED_H.TRN_NO = SAVED_MAT1.TRN_NO

		                                        INNER JOIN TRN_ACCT_MAT_I_TAX AS SAVED_MAT2
		                                        ON SAVED_MAT1.MATERIAL_CODE = SAVED_MAT2.MATERIAL_CODE

		                                        WHERE 
			                                        SUBSTRING(CONVERT(VARCHAR,SAVED_H.PO_NO),13,6) = PARTY_PO_NO 
			                                        AND SAVED_MAT1.MATERIAL_CODE = M.ITEM_CODE
			                                        AND SAVED_H.STATUS_CODE = 0
	                                        )