# SQL Format: GNeSH Format

**01. SELECT keyword:** Own line (no tab indentation).  
- If DISTINCT is present, place it immediately after SELECT.

**02. Selected columns:** Each column separated by a comma must have its own line with one tab indentation.

**03. FROM keyword:** Own line (no tab indentation).

**04. Table names:** Each table must have its own line with one tab indentation.  
- If JOIN is used, include AS Alias_Name.

**05. ON statement:** One tab indentation, on its own line.
- Multiple OR conditions must be on one line enclosed in round brackets.

**06. JOIN's AND conditions:** Each AND condition must have one tab indentation and its own line.

**07. WHERE keyword:** Own line (no tab indentation).

**08. WHERE conditions:** Each condition, including AND conditions, must have one tab indentation and its own line.

**09. GROUP BY keyword:** Own line (no tab indentation).

**10. GROUP BY columns:** Each column separated by a comma must have its own line with one tab indentation.

**11. HAVING keyword:** Own line (no tab indentation).

**12. HAVING conditions:** Each condition, including AND conditions, must have one tab indentation and its own line.

**13. LIMIT keyword:** Own line (no tab indentation), with the limit number immediately following it.

**14. Subqueries:**  
- Apply all the above formatting rules to every subquery.
- The subquery must start at the indentation level of its starting position.
- All internal indentation must be relative to that starting indentation.
- Do not reset the subquery indentation to the beginning of the query.
- The same rules apply recursively to nested subqueries, regardless of their nesting depth.
- For multiple nested subqueries, each subquery must inherit the indentation level of its immediate parent subquery.
- Every nested level must maintain its own relative indentation without affecting the formatting of its parent query.

**Example:**
```sql
SELECT DISTINCT
	EMP.DEPARTMENT_ID,
	EMP.DESIGNATION,
	COUNT(*) AS EMPLOYEE_COUNT,
	AVG(EMP.SALARY) AS AVG_SALARY
FROM
	EMPLOYEE AS EMP

	INNER JOIN DEPARTMENT AS DEPT
	ON EMP.DEPARTMENT_ID = DEPT.DEPARTMENT_ID
	AND (EMP.STATUS_CODE = 0 OR EMP.STATUS_CODE = 1)

	LEFT JOIN LOCATION AS LOC
	ON DEPT.LOCATION_ID = LOC.LOCATION_ID
	AND LOC.STATUS_CODE = 0

WHERE
	EMP.SALARY > 10000
	AND EMP.JOINING_DATE >= '2020-01-01'
	AND (DEPT.STATUS_CODE = 0 OR DEPT.STATUS_CODE = 1)
	AND EMP.DEPARTMENT_ID IN
	(
		SELECT
			PROJ.DEPT_ID
		FROM
			PROJECT AS PROJ

		WHERE
			PROJ.STATUS_CODE = 0
			AND PROJ.BUDGET > 50000
			AND PROJ.DEPT_ID IN
			(
				SELECT
					ASSIGN.DEPT_ID
				FROM
					PROJECT_ASSIGNMENT AS ASSIGN

				WHERE
					ASSIGN.STATUS_CODE = 0
					AND ASSIGN.EMPLOYEE_ID IN
					(
						SELECT
							EMP2.EMPLOYEE_ID
						FROM
							EMPLOYEE AS EMP2

						WHERE
							EMP2.STATUS_CODE = 0
							AND EMP2.SALARY > 20000
					)
			)

		GROUP BY
			PROJ.DEPT_ID

		HAVING
			COUNT(*) > 2
	)

GROUP BY
	EMP.DEPARTMENT_ID,
	EMP.DESIGNATION

HAVING
	COUNT(*) > 5
	AND AVG(EMP.SALARY) > 20000

ORDER BY
	AVG_SALARY DESC

LIMIT 10;
```
**Note:** Line gaps between specific sections make the query easier to read, especially for beginners.