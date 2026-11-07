    ELSE IF @SO_TYPE = 108
    BEGIN

        SET @H_SUB_GL_ACNO = 0

        -- 1. Declare and grab the database name into a variable using the @COMPANY_ID variable
        DECLARE @TARGET_DBNAME NVARCHAR(128);
        
        SELECT 
            @TARGET_DBNAME = ISNULL(MAX(DB_NAME), '') 
        FROM 
            MST_COMPANY
        WHERE
            COMPANY_ID = @COMPANY_ID;

        SET @STR_QRY = '
        SELECT
            @H_SUB_GL_ACNO = ISNULL(SUB_GL_ACNO, 0)
        FROM
            '+QUOTENAME(@SYS_DBNAME)+'..MST_ZGROUP_HARIOM_SUPP
        WHERE
            COMPANY_ID = @P_COMPANY_ID
        '

        EXEC sp_executesql
            @STR_QRY,
            N'@P_COMPANY_ID INT,
            @H_SUB_GL_ACNO INT OUTPUT',
            @P_COMPANY_ID = @COMPANY_ID,
            @H_SUB_GL_ACNO = @H_SUB_GL_ACNO OUTPUT

        -- 2. Inject the dynamic database name using QUOTENAME into the NOT EXISTS clause
        SET @STR_QRY = 
		'
        SELECT DISTINCT
            PO_H.TRN_NO,
            PO_H.TRN_AMEND_NO AS AMEND_NO,
			PO_H.TRN_DATE,
			ACC_GL.SUB_GL_ACNO AS CUSTOMER_CODE,
            MAT_I.MATERIAL_CODE AS CUSTOMER_MATERIAL_CODE,
            MAT_I.PO_QTY,
            MAT_I.RATE,
            MAPPING.MATERIAL_CODE AS MAPPED_MATERIAL_CODE

        FROM
            VW_TRN_PO_H AS PO_H

            INNER JOIN VW_TRN_PO_MAT_I AS MAT_I
            ON PO_H.TRN_NO = MAT_I.TRN_NO
            AND PO_H.TRN_AMEND_NO = MAT_I.AMEND_NO

            LEFT OUTER JOIN MST_MATERIAL_MAPPING AS MAPPING
            ON MAPPING.REF_MATERIAL_CODE = MAT_I.MATERIAL_CODE

            LEFT OUTER JOIN MST_MATERIAL AS MAT
            ON MAT.MATERIAL_CODE = MAPPING.MATERIAL_CODE

            LEFT OUTER JOIN MST_COMAPNY_SUBGL AS COMP_GL
            ON COMP_GL.COMPANY_ID = LEFT(PO_H.TRN_NO,3)

            LEFT OUTER JOIN MST_ACCT_SUB_GL AS ACC_GL
            ON ACC_GL.SUB_GL_ACNO = COMP_GL.SUB_GL_ACNO

        WHERE
            SUBSTRING(CONVERT(VARCHAR(20),PO_H.TRN_NO),8,3) = ''701''
            AND PO_H.TRN_SUB_TYPE IN (10)
			AND PO_H.EMP_CODE1 = 1
            AND PO_H.SUB_GL_ACNO = @P_H_SUB_GL_ACNO
			AND NOT EXISTS(
				SELECT
					SAVED_H.*
				FROM
					' + QUOTENAME(@TARGET_DBNAME) + '..TRN_PO_H AS SAVED_H
				WHERE
					SAVED_H.REF_TRN_NO = PO_H.TRN_NO
					AND SAVED_H.REF_TRN_AMEND_NO = PO_H.TRN_AMEND_NO
			)
        '

        EXEC sp_executesql
            @STR_QRY,
            N'@P_H_SUB_GL_ACNO INT',
            @P_H_SUB_GL_ACNO = @H_SUB_GL_ACNO

        PRINT @H_SUB_GL_ACNO
        PRINT @STR_QRY

    END
