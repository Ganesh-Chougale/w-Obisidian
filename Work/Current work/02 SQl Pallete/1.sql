SELECT
    *,
    STUFF(
        (
            SELECT
                ',' + CAST(SHORT_NAME AS VARCHAR(20)) [text()]
            FROM
                (
                    SELECT
                        DISTINCT TRN_PO_MAT_CRM_I.TRN_NO,
                        TRN_PO_MAT_CRM_I.AMEND_NO,
                        LEFT(TRN_USER_ORDER_MAP_H.REF_TRN_NO, 3) COMPANY_ID,
                        MST_ACCT_SUB_GL.SHORT_NAME
                    FROM
                        TRN_PO_MAT_CRM_I
                        INNER JOIN TRN_USER_ORDER_MAP_H ON TRN_USER_ORDER_MAP_H.TRN_NO = TRN_PO_MAT_CRM_I.REF_TRN_NO
                        INNER JOIN HARIOM_MASTERS.dbo.MST_CRM_COMAPNY_SUBGL ON MST_CRM_COMAPNY_SUBGL.COMPANY_ID = LEFT(TRN_USER_ORDER_MAP_H.REF_TRN_NO, 3)
                        INNER JOIN HARIOM_MASTERS.dbo.MST_ACCT_SUB_GL ON MST_ACCT_SUB_GL.SUB_GL_ACNO = MST_CRM_COMAPNY_SUBGL.SUB_GL_ACNO
                    WHERE
                        SUBSTRING(CONVERT(VARCHAR(20), TRN_PO_MAT_CRM_I.TRN_NO), 8, 3) = 701
                        AND TRN_PO_MAT_CRM_I.TRN_SUB_TYPE = 10
                        AND TRN_PO_MAT_CRM_I.STATUS_CODE = 101
                        AND TRN_PO_MAT_CRM_I.TRN_NO = TRN_PO_H.TRN_NO
                        AND TRN_PO_MAT_CRM_I.AMEND_NO = TRN_PO_H.TRN_AMEND_NO
                ) TMP FOR XML PATH(''),
                TYPE
        ).value('.', 'NVARCHAR(MAX)'),
        1,
        1,
        ''
    ) COMPANY_NAME
FROM
    TRN_PO_H
WHERE
    SUBSTRING(CONVERT(VARCHAR(20), TRN_PO_H.TRN_NO), 8, 3) = 901
    AND TRN_SUB_TYPE = 12
    AND TRN_DATE >= 20261015
    AND TRN_DATE <= 20261114
ORDER BY
    TRN_DATE DESC,
    TRN_NO DESC