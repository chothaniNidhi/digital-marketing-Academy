import { Module } from '../../types/lms';
import { buildLesson, buildSixCategoryQA } from '../contentHelpers';

export const module9: Module = {
  id: 'mod-9',
  number: 9,
  code: 'MOD-09',
  title: 'Excel + Google Sheets + Email Marketing + CRM',
  shortTitle: 'Sheets, Email & CRM',
  description:
    'Master the operational backbone of every marketing team: cleaning and analyzing marketing data in Excel and Google Sheets, building executive reporting dashboards with Pivot Tables and charts, designing compliant automated email campaigns, and managing leads through a structured HubSpot CRM sales pipeline.',
  durationHours: 6,
  theoryHours: 1.5,
  practicalHours: 4.5,
  difficulty: 'beginner',
  skillKey: 'email_marketing',
  finalDeliverableTitle: 'Marketing Report + Email Campaign',
  accentColor: '#16a34a',
  tools: [
    {
      name: 'Microsoft Excel',
      cost: 'Freemium',
      note: 'Free web version (Excel for the web) covers core formulas, PivotTables, and charts; desktop Microsoft 365 unlocks advanced Power Query features.',
    },
    {
      name: 'Google Sheets',
      cost: 'Free',
      note: 'Cloud-native spreadsheet with real-time team collaboration, XLOOKUP/QUERY support, native sharing, and seamless Google Forms/Looker Studio integration.',
    },
    {
      name: 'Mailchimp',
      cost: 'Freemium',
      note: 'Free tier lets you practice audience segmentation, opt-in forms, drag-and-drop newsletters, and campaign analytics with up to 500 contacts.',
    },
    {
      name: 'HubSpot CRM',
      cost: 'Freemium',
      note: 'Generous free forever CRM for managing contacts, companies, deals, visual sales pipelines, tasks, follow-up emails, and reporting dashboards.',
    },
  ],
  chapters: [
    {
      id: 'm9-c1',
      moduleId: 'mod-9',
      number: 1,
      title: 'Excel & Google Sheets Fundamentals, Formulas & Data Cleaning',
      description:
        'Build spreadsheet fluency from raw messy CSV exports to clean, formula-driven marketing datasets using essential aggregation, conditional, and lookup functions.',
      estimatedHours: 1.5,
      topicsCovered: [
        'Spreadsheet Fundamentals & Structure',
        'Number, Date & Layout Formatting',
        'Sorting, Filtering & Freeze Panes',
        'Data Cleaning (Duplicates, TRIM, Text Case, Validation)',
        'SUM, AVERAGE, COUNT, COUNTA',
        'IF, COUNTIF & SUMIF',
        'VLOOKUP & XLOOKUP',
      ],
      lessons: [
        buildLesson({
          id: 'm9-c1-l1',
          moduleId: 'mod-9',
          chapterId: 'm9-c1',
          title: 'Excel & Google Sheets Fundamentals, Formulas & Cleaning',
          durationMinutes: 90,
          level: 'beginner',
          introduction:
            'Every digital marketing role—whether SEO, paid media, social, or email—runs on spreadsheets. Ad platforms export raw CSV files full of inconsistent dates, duplicate leads, trailing spaces, and unformatted currencies. Before you can build a report or optimize a budget, you must know how to structure, clean, format, and summarize data reliably using Microsoft Excel and Google Sheets.',
          learningObjectives: [
            'Organize marketing spreadsheets into raw data, clean working data, and summary tabs using tidy-data principles.',
            'Apply professional formatting, sorting, filtering, freeze panes, and dropdown data validation to prevent input errors.',
            'Clean messy lead lists and campaign exports by removing duplicates, trimming whitespace, fixing capitalization, and splitting text.',
            'Use SUM, AVERAGE, COUNT, COUNTA, IF, COUNTIF, and SUMIF to calculate campaign totals and conditional KPIs.',
            'Merge two tables—such as leads and campaign spend—accurately using VLOOKUP and XLOOKUP.',
          ],
          meaningAndDefinition:
            'A spreadsheet is a grid of rows (records) and columns (fields/attributes) that stores structured data and executes dynamic calculations via formulas. Data cleaning is the process of detecting and fixing errors, duplicates, missing values, and inconsistent formats so that formulas and reports produce accurate business decisions.',
          detailedExplanation: [
            'Tidy Data Architecture: Always keep one record per row and one attribute per column (for example: Date, Channel, Campaign Name, Impressions, Clicks, Leads, Spend, Revenue). Never merge cells inside a data table—merged cells break sorting, filtering, formulas, and Pivot Tables. Freeze your header row (`View > Freeze > 1 row`) and bold column names so context stays visible when scrolling.',
            'Formatting for Readability & Accuracy: Store numbers as true numeric values (not text with manually typed "$" symbols). Apply Currency formatting (`$#,##0.00`), Percentage formatting (`0.0%`), and ISO-style consistent dates (`YYYY-MM-DD`). Proper data types ensure formulas like `SUM` and `AVERAGE` never ignore values or throw `#VALUE!` errors.',
            'Sorting & Filtering: Use AutoFilter (`Data > Create a filter` in Google Sheets or `Ctrl+Shift+L` in Excel) to inspect subsets without deleting data. Multi-level sorting (e.g., sort by Channel A–Z, then Spend High–Low) quickly surfaces top-performing and underperforming campaigns.',
            'Essential Data Cleaning Workflow: Before running any calculation, duplicate your raw tab as a backup. Then run (1) Remove Duplicates (`Data > Data cleanup` / `Data > Remove Duplicates`), (2) `TRIM()` to strip hidden leading/trailing spaces that break lookups, (3) `PROPER()`, `UPPER()`, or `LOWER()` to standardize names and emails (always lowercase email addresses), (4) Find & Replace (`Ctrl+H`) to standardize channel labels like "fb", "FB Ads", and "Facebook" into a single value "Meta Ads", and (5) Split Text to Columns when full names or UTM strings arrive in one cell.',
            'Core Aggregation & Conditional Formulas: `SUM` adds numeric values; `AVERAGE` computes the arithmetic mean; `COUNT` counts only numeric cells while `COUNTA` counts all non-empty cells (great for counting total leads by email address). `IF` applies logical tests (e.g., flagging campaigns as "Scale" or "Review"). `COUNTIF` counts rows meeting one criterion (e.g., leads from "Google Ads"), and `SUMIF` totals spend or revenue for rows matching a specific criterion.',
            'Table Lookups — VLOOKUP vs XLOOKUP: Real marketing data is rarely in one sheet—ad spend lives in one export while closed revenue sits in your CRM export. `VLOOKUP(lookup_value, table_array, col_index, FALSE)` searches vertically in the leftmost column and returns a value to its right (always use `FALSE` for exact matches!). `XLOOKUP(lookup_value, lookup_array, return_array, if_not_found)` is the modern replacement available in Excel 365 and Google Sheets: it can look left or right, doesn’t break when columns are inserted, and handles missing values gracefully without nesting `IFERROR`.',
          ],
          importantTerminology: [
            {
              term: 'Cell Reference (Relative vs Absolute)',
              definition:
                'Relative references (e.g., A2) shift when copied across rows or columns, whereas absolute references (e.g., $B$1) stay locked to a specific cell.',
              example: '=B2/$B$10 locks the denominator row so every campaign calculates its exact share of total spend.',
            },
            {
              term: 'Tidy Data',
              definition:
                'A table layout where each row is one observation, each column is one variable, and there are no merged cells or blank summary rows inside the dataset.',
              example: 'One row per campaign per date rather than side-by-side monthly blocks.',
            },
            {
              term: 'Data Validation',
              definition:
                'Rules applied to cells (such as dropdown lists or date ranges) that stop teammates from entering inconsistent values.',
              example: 'Restricting the Channel column to a dropdown: Google Ads, Meta Ads, Email, Organic SEO.',
            },
            {
              term: 'Exact Match (FALSE / 0)',
              definition:
                'A lookup parameter forcing VLOOKUP to match the exact ID or text rather than returning an approximate guess.',
              example: '=VLOOKUP(A2, CRM_Data!A:D, 4, FALSE)',
            },
            {
              term: 'TRIM',
              definition:
                'A text cleaning function that removes extra leading, trailing, and repeated internal spaces.',
              example: '=TRIM("  riya@example.com  ") returns "riya@example.com".',
            },
            {
              term: 'COUNT vs COUNTA',
              definition:
                'COUNT tallies cells containing numbers only; COUNTA tallies every non-blank cell including text, emails, and dates.',
              example: 'Use COUNTA(B2:B501) to count 500 subscriber email addresses.',
            },
          ],
          howItWorks: [
            'Import or paste the untouched raw CSV into a dedicated `Raw_Data` tab and protect it from accidental edits.',
            'Duplicate the tab as `Clean_Data`, remove blank rows and duplicates, fix text casing/spaces using helper formulas (`TRIM`, `LOWER`, `PROPER`), and paste cleaned results back as Values (`Ctrl+Shift+V`).',
            'Standardize categories (Channel, Status, Source) with Find & Replace and apply Data Validation dropdowns for future entries.',
            'Format currency, percentage, integer, and date columns consistently and enable Freeze Row 1 plus AutoFilter.',
            'Use `SUM`, `AVERAGE`, `COUNT`, `COUNTA`, `IF`, `COUNTIF`, and `SUMIF` inside a separate `Summary` tab that pulls dynamically from `Clean_Data`.',
            'Enrich records across tabs using `VLOOKUP` or `XLOOKUP` (e.g., pulling CRM Deal Value onto the Ad Campaign table by Campaign ID) wrapped in error handling.',
          ],
          whyBusinessesUseIt: [
            'Prevents costly budget mistakes caused by double-counted leads or broken totals from dirty exports.',
            'Saves hours of manual weekly reporting through dynamic, reusable formula templates.',
            'Combines disconnected data sources (Google Ads, Meta Ads, Email, CRM) into a single source of truth.',
            'Enables fast, auditable decision-making for managers and clients without requiring complex coding.',
          ],
          typesAndCategories: [
            {
              name: 'Aggregation Functions',
              description: 'Summarize numeric volumes and records across a range.',
              example: 'SUM, AVERAGE, COUNT, COUNTA, MIN, MAX',
            },
            {
              name: 'Logical & Conditional Functions',
              description: 'Evaluate rules and count or sum only rows matching specific business criteria.',
              example: 'IF, COUNTIF, SUMIF, COUNTIFS, SUMIFS',
            },
            {
              name: 'Lookup & Reference Functions',
              description: 'Join or retrieve matching records from another table or tab using a unique key.',
              example: 'VLOOKUP, XLOOKUP, INDEX/MATCH',
            },
            {
              name: 'Text & Cleaning Functions',
              description: 'Normalize inconsistent capitalization, whitespace, and combined strings.',
              example: 'TRIM, LOWER, UPPER, PROPER, LEFT, RIGHT, SPLIT',
            },
          ],
          realWorldExamples: [
            {
              brandOrScenario: 'D2C Skincare Brand — Paid Campaign Reconciliation',
              context:
                'The marketing associate received a Meta export where "facebook", "FB ", and "Meta Ads" were all listed as separate sources, causing SUMIF totals to miss 38% of spend.',
              outcome:
                'Using TRIM, Find & Replace, and a Data Validation dropdown standardized all 1,200 rows; SUMIF and XLOOKUP reconciled ad spend with Shopify revenue accurately in 15 minutes.',
              isSimulated: true,
            },
            {
              brandOrScenario: 'B2B SaaS Webinar Lead Cleanup',
              context:
                'A CSV export of 840 webinar signups contained 112 duplicate emails (some uppercase, some lowercase) and missing spaces in first names.',
              outcome:
                'Applying LOWER(), TRIM(), and Remove Duplicates reduced the list to 728 unique, clean contacts before uploading to Mailchimp—cutting bounce risk and keeping the brand inside its free contact tier.',
              isSimulated: true,
            },
          ],
          professionalUseCases: [
            'Cleaning lead exports before importing contacts into Mailchimp or HubSpot CRM.',
            'Tracking daily/weekly ad spend, clicks, leads, and budget pacing by channel.',
            'Joining CRM closed-won deal revenue back to marketing campaign IDs via XLOOKUP.',
            'Building automated QA flags with IF() to spotlight campaigns with CPA above target.',
          ],
          toolsRequired: [
            {
              name: 'Google Sheets',
              cost: 'Free',
              purpose: 'Primary collaborative spreadsheet for cleaning, formulas, and shareable client trackers.',
            },
            {
              name: 'Microsoft Excel',
              cost: 'Freemium',
              purpose: 'Industry-standard desktop and web spreadsheet for large datasets and corporate reporting.',
            },
          ],
          toolTutorials: [
            {
              toolName: 'Google Sheets — Clean a Messy Lead Sheet & Build Summary Formulas',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Create a new sheet titled "Marketing_Data_Cleanup" with three tabs: Raw_Data, Clean_Data, and Summary.',
                'In Clean_Data, add helper columns using `=PROPER(TRIM(A2))` for Name and `=LOWER(TRIM(B2))` for Email.',
                'Copy the helper columns, select Paste Special > Values only (`Ctrl+Shift+V`), then delete the temporary helper columns.',
                'Highlight all rows and click Data > Data cleanup > Remove duplicates, checking the Email column.',
                'Select the Channel column, click Data > Data validation > Add rule > Dropdown, and list: Google Ads, Meta Ads, Email, Organic.',
                'In the Summary tab, use `=COUNTA(Clean_Data!B2:B500)` for Total Unique Leads, `=COUNTIF(Clean_Data!D2:D500, "Meta Ads")` for Meta Leads, and `=SUMIF(Clean_Data!D2:D500, "Meta Ads", Clean_Data!E2:E500)` for Meta Revenue.',
              ],
              outputPreview: 'Total Leads: 142 | Meta Ads Leads: 54 | Meta Revenue: $4,320 | Lookup Status: Matched 100%',
            },
            {
              toolName: 'Microsoft Excel — Merge Campaign Spend with CRM Revenue via XLOOKUP',
              costType: 'Freemium',
              requiresLiveAccount: false,
              steps: [
                'Open your workbook with Sheet1 (`Campaigns`: Campaign_ID, Channel, Spend) and Sheet2 (`CRM_Revenue`: Campaign_ID, Deals_Won, Revenue).',
                'Select cell D2 in `Campaigns` and type the header `CRM Revenue`.',
                'Enter `=XLOOKUP(A2, CRM_Revenue!$A$2:$A$100, CRM_Revenue!$C$2:$C$100, 0)` (or use `=IFERROR(VLOOKUP(A2, CRM_Revenue!$A$2:$C$100, 3, FALSE), 0)` in older Excel versions).',
                'Double-click the fill handle at the bottom-right corner of D2 to auto-fill down every campaign row.',
                'Format column D as Currency and add column E `ROAS` with `=IF(C2>0, D2/C2, 0)`.',
              ],
              outputPreview: 'CMP-101 | Google Ads | Spend: $1,200 | CRM Revenue: $5,400 | ROAS: 4.50x',
            },
          ],
          practicalDemonstration: {
            title: 'From Raw Lead CSV to Formula-Driven Channel Summary',
            scenario:
              'You are given 50 messy lead rows containing mixed casing, duplicate email addresses, inconsistent channel tags ("fb", "META", "Meta Ads"), and a separate Campaign_Spend lookup table.',
            steps: [
              'Duplicate Raw_Data to Clean_Data so original records remain preserved.',
              'Clean First Name with `=PROPER(TRIM(cell))` and Email with `=LOWER(TRIM(cell))`, then paste values.',
              'Standardize Channel names via Find & Replace and remove duplicate rows based on Email.',
              'Use `XLOOKUP` to pull each lead’s associated Campaign Cost-Per-Lead benchmark from the Reference tab.',
              'Build a mini summary table using `COUNTA`, `COUNTIF`, `SUMIF`, `AVERAGE`, and an `IF` flag marking any channel exceeding the $25 target CPL.',
            ],
            sampleOutput:
              'Channel Summary:\n- Google Ads | Leads: 18 | Revenue: $3,600 | Avg Deal: $200 | Status: Scale\n- Meta Ads | Leads: 15 | Revenue: $2,100 | Avg Deal: $140 | Status: Optimize\n- Email | Leads: 12 | Revenue: $2,400 | Avg Deal: $200 | Status: Scale',
            note: 'Note: Sample dataset is simulated for practice.',
          },
          handsOnAssignment: {
            title: 'Build a Cleaned Multi-Tab Campaign Tracker',
            instructions: [
              'Create a spreadsheet with 30 fictional lead/campaign rows intentionally containing 4 duplicates, 5 messy whitespace/case errors, and inconsistent channel labels.',
              'Clean the dataset in a separate Clean_Data tab and document every step taken.',
              'Write working formulas for SUM, AVERAGE, COUNT, COUNTA, IF, COUNTIF, SUMIF, and either XLOOKUP or VLOOKUP.',
              'Format all headers, currency, percentages, and dates cleanly with Freeze Row 1 enabled.',
            ],
            deliverable: 'Shareable Google Sheets link or Excel (.xlsx) workbook with Raw_Data, Clean_Data, and Summary tabs.',
            estimatedMinutes: 35,
          },
          expectedPracticalOutput:
            'An error-free workbook (no `#N/A`, `#VALUE!`, or `#DIV/0!`) displaying clean standardized records, locked absolute references where required, and a dynamic summary table updated entirely by formulas.',
          commonMistakes: [
            'Editing or deleting rows directly inside the Raw_Data export without keeping an untouched backup tab.',
            'Forgetting `FALSE` at the end of `VLOOKUP`, causing silent approximate-match errors.',
            'Merging header or data cells inside a table, which breaks sorting, filtering, and lookups.',
            'Typing currency symbols manually instead of using number formatting (turning numbers into text).',
            'Leaving trailing spaces in lookup IDs so `XLOOKUP` or `VLOOKUP` unexpectedly returns `#N/A`.',
          ],
          bestPractices: [
            'Always keep `Raw_Data`, `Clean_Data`, and `Summary` in separate color-coded tabs.',
            'Prefer `XLOOKUP` over `VLOOKUP` when supported, and always wrap divisions in `IF` or `IFERROR` to prevent `#DIV/0!`.',
            'Standardize emails in lowercase and use dropdown Data Validation on all category columns.',
            'Lock reference ranges with `$` signs (e.g., `$A$2:$C$50`) before dragging formulas downward.',
          ],
          interviewQuestions: [
            {
              question: 'What is the difference between COUNT and COUNTA in Excel/Google Sheets?',
              sampleAnswer:
                'COUNT only counts cells containing numeric values (including dates), while COUNTA counts every non-empty cell—including text, emails, and IDs. For example, to count how many email subscribers are in column B, I always use COUNTA.',
            },
            {
              question: 'Why is XLOOKUP preferred over VLOOKUP for marketing reports?',
              sampleAnswer:
                'XLOOKUP can search both left and right, references explicit lookup and return columns so inserting a new column won’t break the formula, defaults to exact match (eliminating the classic VLOOKUP FALSE mistake), and includes a built-in if_not_found argument.',
            },
          ],
          faqs: [
            {
              question: 'Should I learn Microsoft Excel or Google Sheets first?',
              answer:
                'Learn both together—about 90% of core formulas (`SUM`, `AVERAGE`, `IF`, `COUNTIF`, `SUMIF`, `VLOOKUP`, `XLOOKUP`) work identically in both tools. Google Sheets excels for live team collaboration and free web sharing; Excel excels for massive enterprise files.',
            },
            {
              question: 'Why does my SUM formula return 0 even though I see numbers?',
              answer:
                'Those numbers are almost certainly stored as text (often left-aligned or containing hidden spaces/currency symbols). Convert them using `=VALUE(TRIM(cell))` or Data > Format > Number.',
            },
          ],
          lessonSummary:
            'Reliable marketing analysis starts with tidy data structure, strict cleaning routines (`TRIM`, case normalization, Remove Duplicates, Data Validation), and core dynamic formulas (`SUM`, `AVERAGE`, `COUNT`, `COUNTA`, `IF`, `COUNTIF`, `SUMIF`, `VLOOKUP`, `XLOOKUP`).',
          quickFormulas: [
            {
              name: 'SUM',
              formula: '=SUM(E2:E100)',
              note: 'Totals all numeric ad spend or revenue values in the range.',
            },
            {
              name: 'AVERAGE',
              formula: '=AVERAGE(F2:F100)',
              note: 'Calculates average deal value, CPC, or order size.',
            },
            {
              name: 'COUNT',
              formula: '=COUNT(E2:E100)',
              note: 'Counts cells containing numbers only (ignores text and blanks).',
            },
            {
              name: 'COUNTA',
              formula: '=COUNTA(B2:B100)',
              note: 'Counts all non-empty cells—ideal for counting total leads or emails.',
            },
            {
              name: 'IF',
              formula: '=IF(G2>=3, "Scale", "Optimize")',
              note: 'Flags campaigns meeting a target ROAS of 3.0x or higher.',
            },
            {
              name: 'COUNTIF',
              formula: '=COUNTIF(D2:D100, "Meta Ads")',
              note: 'Counts how many leads originated from Meta Ads.',
            },
            {
              name: 'SUMIF',
              formula: '=SUMIF(D2:D100, "Google Ads", E2:E100)',
              note: 'Sums spend or revenue only for rows matching Google Ads.',
            },
            {
              name: 'VLOOKUP (Exact Match)',
              formula: '=IFERROR(VLOOKUP(A2, Ref!$A$2:$C$50, 3, FALSE), 0)',
              note: 'Looks up Campaign ID in leftmost column of Ref and returns column 3 safely.',
            },
            {
              name: 'XLOOKUP (Modern Lookup)',
              formula: '=XLOOKUP(A2, Ref!$A$2:$A$50, Ref!$C$2:$C$50, "Not Found")',
              note: 'Exact-match lookup that works left or right and resists column insertions.',
            },
            {
              name: 'Clean Email Text',
              formula: '=LOWER(TRIM(B2))',
              note: 'Removes extra spaces and lowercases emails before deduplication.',
            },
          ],
          qaItems: buildSixCategoryQA('m9-c1-l1', 'Spreadsheets & Formulas', {
            basic: {
              q: 'Why should you keep an untouched Raw_Data tab in every marketing spreadsheet?',
              a: 'To preserve the original export as an audit trail in case cleaning or formulas accidentally corrupt data.',
              ex: 'If you overwrite raw CSV values while deleting rows or running Find & Replace, you cannot verify numbers later without re-downloading the export.',
              rw: 'An agency analyst mistakenly deleted 40 organic leads during filtering cleanup, then restored them in 10 seconds from Raw_Data.',
              why: 'Separating raw inputs from cleaned working tabs prevents irreversible data loss.',
            },
            intermediate: {
              q: 'When should you use SUMIF vs COUNTIF on a lead tracking sheet?',
              a: 'Use COUNTIF to count how many leads match a condition, and SUMIF to add numeric totals (spend, revenue, clicks) for rows matching that condition.',
              ex: 'COUNTIF answers "How many leads came from LinkedIn?" while SUMIF answers "How much pipeline revenue came from LinkedIn?"',
              rw: 'On a 500-row lead sheet, `=COUNTIF(C2:C501,"LinkedIn")` returns 62 leads; `=SUMIF(C2:C501,"LinkedIn",F2:F501)` returns $124,000 in deal value.',
              why: 'COUNTIF counts rows; SUMIF aggregates numeric values tied to those rows.',
            },
            advanced: {
              q: 'Why does VLOOKUP break when a teammate inserts a new column in the source table, and how does XLOOKUP solve it?',
              a: 'VLOOKUP relies on a hardcoded column index number (like 3), whereas XLOOKUP references the return column range directly.',
              ex: 'Inserting a "Region" column shifts Revenue from column 3 to column 4, breaking VLOOKUP silently or returning wrong data. XLOOKUP automatically updates its range reference.',
              rw: 'A monthly ROI dashboard kept returning Region names instead of Revenue until migrated to `=XLOOKUP(A2,CRM!A:A,CRM!E:E,0)`.',
              why: 'Explicit range references make spreadsheet models resilient to schema changes.',
            },
            scenario: {
              q: 'You imported 300 leads into Google Sheets and your XLOOKUP returns "Not Found" for 40 records that clearly exist in the second tab. What is the most likely cause?',
              a: 'Trailing spaces, mismatched capitalization/formatting, or numbers stored as text in one of the lookup columns.',
              ex: '`"CMP-101 "` (with a space) does not equal `"CMP-101"` in exact-match lookups.',
              rw: 'Wrapping the lookup column in `=TRIM(UPPER(A2))` fixed 38 of 40 mismatches instantly.',
              why: 'Exact lookups compare character-by-character including invisible whitespace and data type.',
            },
            interview: {
              q: 'Walk me through how you clean a messy marketing CSV file before analyzing it.',
              a: 'Back up Raw_Data, trim spaces, standardize text case (lowercase emails, proper-case names), remove duplicates, normalize category labels with Find & Replace, check numeric/date formats, and add Data Validation dropdowns.',
              ex: 'Following a repeatable checklist prevents broken Pivot Tables and duplicate email sends.',
              rw: 'Recruiters frequently test candidates with a 10-minute Google Sheets cleanup exercise during hiring.',
              why: 'This demonstrates operational rigor, data hygiene awareness, and repeatable workflow discipline.',
            },
            faq: {
              q: 'Do absolute cell references ($A$1) matter if I only have one small summary table?',
              a: 'Yes—whenever you copy or drag a formula across rows or columns, unanchored lookup ranges shift down and start missing top rows.',
              ex: 'Dragging `=SUMIF(C2:C50, G2, E2:E50)` down one row silently becomes `C3:C51`, dropping row 2 from the calculation.',
              rw: 'Always anchor range bounds as `$C$2:$C$50` when dragging summary tables.',
              why: 'Relative shifting causes subtle off-by-one errors that are hard to spot visually.',
            },
          }),
          quickQuizIds: ['q-m9-1'],
        }),
      ],
    },
    {
      id: 'm9-c2',
      moduleId: 'mod-9',
      number: 2,
      title: 'Pivot Tables, Charts & Marketing Reporting Dashboards',
      description:
        'Transform cleaned marketing tables into visual insights and executive-ready dashboards using conditional formatting, Pivot Tables, charts, and storytelling layout.',
      estimatedHours: 1.5,
      topicsCovered: [
        'Conditional Formatting & Visual Cues',
        'Pivot Tables (Rows, Columns, Values, Filters & Grouping)',
        'Choosing the Right Marketing Chart',
        'KPI Cards & Executive Dashboard Design',
        'Weekly & Monthly Marketing Reporting',
      ],
      lessons: [
        buildLesson({
          id: 'm9-c2-l1',
          moduleId: 'mod-9',
          chapterId: 'm9-c2',
          title: 'Pivot Tables, Charts & Marketing Reporting',
          durationMinutes: 90,
          level: 'beginner',
          introduction:
            'Stakeholders do not have time to read 2,000 raw rows of campaign exports. They want clear answers in 30 seconds: Which channel generated the most revenue? Where is cost per lead rising? What should we scale next week? Conditional formatting, Pivot Tables, charts, and clean reporting dashboards turn raw numbers into persuasive business decisions.',
          learningObjectives: [
            'Apply conditional formatting rules (color scales, threshold highlights, data bars) to spot winners and red flags immediately.',
            'Build Pivot Tables to group and summarize campaign performance by channel, month, and device without writing complex formulas.',
            'Select the correct chart type (line, bar/column, stacked bar, combo, donut) for every marketing metric.',
            'Design a concise, executive-ready Marketing Reporting Dashboard with KPI cards, visuals, and actionable commentary.',
          ],
          meaningAndDefinition:
            'A Pivot Table is an interactive summary engine that reorganizes, groups, counts, sums, and averages thousands of rows in seconds via drag-and-drop fields (Rows, Columns, Values, Filters). A marketing dashboard combines headline KPIs, charts, and brief insights on one clean screen so decision-makers can evaluate performance at a glance.',
          detailedExplanation: [
            'Conditional Formatting: Instead of reading every number manually, let color signal status. Use Traffic-Light Rules (Green if ROAS ≥ 3.0x, Yellow if 1.5x–2.99x, Red if < 1.5x), Color Scales for heatmap matrices (e.g., CTR by hour of day), and Data Bars to visually compare lead volume inline inside a table.',
            'Pivot Table Anatomy: Every Pivot Table uses four zones: (1) Rows (what you group by, e.g., Channel or Campaign), (2) Columns (optional cross-tab split, e.g., Month or Device), (3) Values (numeric metric summarized with SUM, AVERAGE, COUNT, or Calculated Field like `=Revenue/Spend`), and (4) Filters/Slicers (interactive dropdowns to filter by Country, Quarter, or Brand). Grouping dates automatically turns daily rows into clean Monthly or Quarterly rollups.',
            'Choosing the Right Chart: Use Line charts for trends over time (weekly traffic, monthly leads, email open rate trend). Use Horizontal Bar charts for ranking categories with longer names (top campaigns, traffic sources). Use Column charts for discrete period comparisons (Q1 vs Q2 revenue). Use Combo charts (column + line with dual axis) to show Spend (bars) alongside ROAS or CPL (line). Avoid 3D pie charts—only use pie/donut charts when comparing 2–5 parts of a 100% whole.',
            'Executive Marketing Dashboard Structure: Follow a top-to-bottom visual hierarchy: (1) Title bar with reporting period and date range, (2) 4–6 KPI Scorecard tiles showing Metric, Current Value, and % Change vs Previous Period (e.g., Spend, Leads, CPL, Revenue, ROAS, Conversion Rate), (3) 2–3 core charts powered by clean Pivot Tables, (4) Channel Performance Breakdown table with conditional formatting, and (5) a short "Key Insights & Next Actions" text box—because numbers without recommendations are just data.',
          ],
          importantTerminology: [
            {
              term: 'Pivot Table',
              definition:
                'A drag-and-drop summarization tool that aggregates large flat tables by categories and dates dynamically.',
              example: 'Summarizing 5,000 daily ad rows into Total Spend & Leads by Channel and Month in under 30 seconds.',
            },
            {
              term: 'Calculated Field',
              definition:
                'A custom formula created inside a Pivot Table to calculate ratios like CTR, CPL, or ROAS accurately from summed totals.',
              example: 'ROAS = SUM(Revenue) / SUM(Spend) rather than averaging row-level ROAS percentages.',
            },
            {
              term: 'Weighted Ratio Trap',
              definition:
                'The mistake of averaging daily percentages (CTR, Conversion Rate, ROAS) instead of dividing total numerator by total denominator.',
              example: 'Day 1: 1/1 click (100% CTR). Day 2: 1/99 clicks (1% CTR). True CTR is 2/100 = 2%, not 50.5%.',
            },
            {
              term: 'Slicer',
              definition:
                'An interactive visual filter button linked to one or more Pivot Tables and charts on a dashboard.',
              example: 'Clicking "Q4" or "Meta Ads" updates every dashboard chart simultaneously.',
            },
            {
              term: 'Conditional Formatting',
              definition:
                'Dynamic visual styling applied to cells based on their numeric or text values.',
              example: 'Automatically highlighting cells red whenever CPA exceeds $40.',
            },
          ],
          howItWorks: [
            'Verify your `Clean_Data` table has clear single-row headers, zero blank rows, and proper date/number formats.',
            'Insert a Pivot Table onto a new tab (`Pivot_Engine`) and drag Channel to Rows, Month to Columns, and Spend/Leads/Revenue to Values.',
            'Add Calculated Fields for derived ratios (`CTR = Clicks/Impressions`, `CPL = Spend/Leads`, `ROAS = Revenue/Spend`) so averages are properly weighted.',
            'Build visual charts directly from the Pivot Table summaries, remove gridlines/chart junk, add clear action-oriented chart titles, and format data labels.',
            'Arrange KPI scorecards, charts, slicers, and conditional-formatted summary tables onto a clean `Dashboard` tab with hidden gridlines (`View > Show > Gridlines` off).',
            'Write 3 concise bullet takeaways explaining What Happened, Why It Happened, and What To Do Next.',
          ],
          whyBusinessesUseIt: [
            'Turns overwhelming raw data into fast, executive-ready decisions in less than 5 minutes each Monday morning.',
            'Eliminates manual copy-paste errors when refreshing weekly or monthly reports—just paste new rows and refresh.',
            'Highlights wasted ad spend and high-ROI scaling opportunities visually using conditional color cues.',
            'Aligns marketing teams, sales managers, and clients around a shared set of accurate KPIs.',
          ],
          typesAndCategories: [
            {
              name: 'Line & Area Charts',
              description: 'Track continuous performance changes across days, weeks, or months.',
              example: 'Weekly Organic Traffic & Leads over 12 weeks.',
            },
            {
              name: 'Bar & Column Charts',
              description: 'Compare magnitudes across channels, campaigns, or landing pages.',
              example: 'Total Revenue by Acquisition Channel (Google Ads, Meta, Email, SEO).',
            },
            {
              name: 'Combo Chart (Bar + Line)',
              description: 'Compare volume against efficiency on two scales.',
              example: 'Monthly Ad Spend (columns) vs ROAS (line).',
            },
            {
              name: 'Heatmap / Conditional Table',
              description: 'Use color gradients inside tables to reveal high/low pockets instantly.',
              example: 'CPL by Campaign and Region shaded green to red.',
            },
          ],
          realWorldExamples: [
            {
              brandOrScenario: 'Ecommerce Store — Monthly Channel ROI Dashboard',
              context:
                'Leadership previously received a 6-page raw spreadsheet every month and rarely read past page 1.',
              outcome:
                'Replacing it with a single-tab Pivot-powered dashboard featuring 5 KPI cards, a Spend vs Revenue combo chart, and a 3-bullet action summary helped leadership shift 20% of budget from underperforming display ads to Email & Search, lifting blended ROAS from 2.4x to 3.3x.',
              isSimulated: true,
            },
            {
              brandOrScenario: 'EdTech Bootcamp — Lead Source Conversion Report',
              context:
                'Meta Ads appeared to win because it delivered 400 leads vs 120 from Google Search.',
              outcome:
                'A Pivot Table cross-tabbing Source vs Enrolled Students revealed Google Search converted at 12% vs Meta at 2.5%—making Search far more profitable per enrolled student.',
              isSimulated: true,
            },
          ],
          professionalUseCases: [
            'Weekly paid media pacing and ROI reports for clients or marketing directors.',
            'Monthly executive marketing reviews summarizing funnel volume from impressions to closed revenue.',
            'Email performance dashboards comparing newsletter campaigns by open rate, CTR, and conversions.',
            'Content marketing audits ranking blog posts by organic clicks, leads, and engagement.',
          ],
          toolsRequired: [
            {
              name: 'Google Sheets',
              cost: 'Free',
              purpose: 'Cloud Pivot Tables, Slicers, native charts, and live shareable dashboard links.',
            },
            {
              name: 'Microsoft Excel',
              cost: 'Freemium',
              purpose: 'Rich PivotTables, Calculated Fields, Data Bars, Sparklines, and executive PDF exports.',
            },
          ],
          toolTutorials: [
            {
              toolName: 'Google Sheets — Create a Pivot Table + Marketing Dashboard',
              costType: 'Free',
              requiresLiveAccount: false,
              steps: [
                'Click inside your `Clean_Data` range and go to `Insert > Pivot table > New sheet`.',
                'In the Pivot Table editor, add `Channel` under Rows, and add `Spend`, `Clicks`, `Leads`, and `Revenue` under Values (summarized by SUM).',
                'Click `Values > Add > Calculated field`, name it `CPL`, and enter `=Spend/Leads` (wrap with `IF(Leads>0, Spend/Leads, 0)` if zero-lead rows exist).',
                'Highlight the Pivot summary, click `Insert > Chart`, select Column or Combo chart, and write a descriptive title like "Google Ads Leads at 3.8x ROAS".',
                'Add a Slicer (`Data > Add a slicer`) set to `Month` or `Channel` and place it beside your KPI scorecard cards on a clean `Dashboard` tab with gridlines hidden.',
              ],
              outputPreview: 'Clean 1-page Dashboard: 5 KPI Scorecards | Spend vs Revenue Combo Chart | Channel CPL Heatmap | 3 Actionable Insights',
            },
            {
              toolName: 'Microsoft Excel — Conditional Formatting & Date Grouping in PivotTables',
              costType: 'Freemium',
              requiresLiveAccount: false,
              steps: [
                'Convert `Clean_Data` into an official Excel Table (`Ctrl+T`) so future new rows expand automatically.',
                'Choose `Insert > PivotTable`, place `Date` into Rows (Excel auto-groups by Years/Months), and `Revenue` into Values.',
                'Select the CPL column of your summary table, click `Home > Conditional Formatting > Color Scales > Green-Yellow-Red` (reversed so lower CPL is green).',
                'Go to `PivotTable Analyze > Insert Slicer`, pick `Channel`, and connect it to all dashboard PivotTables via `Report Connections`.',
                'Hide sheet gridlines (`View > Gridlines`) and add subtle borderless KPI cards linked directly to Pivot cells.',
              ],
              outputPreview: 'Interactive Excel Table + Refreshable Monthly PivotTable (`Ctrl+Alt+F5`) + Connected Channel Slicers',
            },
          ],
          practicalDemonstration: {
            title: 'Monthly Multi-Channel Performance Dashboard',
            scenario:
              'You manage $15,000/month across Google Ads, Meta Ads, LinkedIn Ads, and Email Marketing and must deliver a 1-page Monthly Marketing Report to the Founder.',
            steps: [
              'Build a Pivot Table aggregating Spend, Impressions, Clicks, Leads, and Revenue by Channel.',
              'Add Calculated Fields for CTR (`Clicks/Impressions`), CPL (`Spend/Leads`), and ROAS (`Revenue/Spend`).',
              'Apply Green/Yellow/Red Conditional Formatting rules to ROAS (≥3.0x Green, 1.5–2.99x Yellow, <1.5x Red).',
              'Create two clean charts: (1) Revenue vs Spend by Channel (Column) and (2) Weekly Leads Trend (Line).',
              'Write a 3-line Executive Summary recommending next month’s budget split.',
            ],
            sampleOutput:
              'KPIs: Spend $15,000 | Leads 412 | Blended CPL $36.41 | Revenue $52,800 | Blended ROAS 3.52x (+18% MoM)\nTop Insight: Email drove $14,200 on $500 spend (28.4x ROAS); shift $1,500 from underperforming LinkedIn top-of-funnel to Google Search high-intent keywords.',
            note: 'Note: Numbers represent a simulated case study.',
          },
          handsOnAssignment: {
            title: 'Build a 1-Page Executive Marketing Dashboard',
            instructions: [
              'Using a dataset of at least 60 daily campaign rows across 4 channels, build a Pivot Table summarizing Spend, Clicks, Leads, and Revenue.',
              'Create Calculated Fields for CTR, CPL, and ROAS—do not average row-level percentages.',
              'Add at least 2 charts (one trend line chart, one channel comparison chart) plus conditional formatting on CPL/ROAS.',
              'Design a clean Dashboard tab with KPI cards and 3 concise recommendation bullets.',
            ],
            deliverable: 'Single-screen Dashboard tab inside Excel or Google Sheets (exported screenshot/PDF + live link).',
            estimatedMinutes: 40,
          },
          expectedPracticalOutput:
            'A clutter-free, scannable dashboard tab with accurate weighted KPIs, readable titles/labels, cohesive green-accent branding, hidden gridlines, and strategic commentary.',
          commonMistakes: [
            'Averaging row-level CTR, Conversion Rate, or ROAS percentages instead of calculating from summed totals.',
            'Using pie charts with 8+ slices or 3D effects that distort visual proportions.',
            'Leaving default titles like "Chart Title" or "Sum of Revenue" instead of insight-driven headlines.',
            'Forgetting to convert raw data to an Excel Table or update the Pivot data range when new rows are added.',
            'Presenting charts without any written recommendation on what action to take next.',
          ],
          bestPractices: [
            'Lead with business outcomes (Revenue, Pipeline, ROAS, Qualified Leads) before vanity metrics (Impressions).',
            'Use insight-driven chart titles (e.g., "Email & Search Generate 72% of Revenue" instead of "Revenue by Channel").',
            'Apply consistent brand colors and limit each dashboard to 1–2 focal accent colors plus green/red for status.',
            'Always include a comparison period (MoM, WoW, or vs Target) so leaders know whether a metric is good or bad.',
          ],
          interviewQuestions: [
            {
              question: 'Why should you never simply average daily CTR or ROAS in a marketing report?',
              sampleAnswer:
                'Because daily percentages have different weights (impressions or spend volumes). Averaging a 10% CTR day with 100 impressions and a 2% CTR day with 10,000 impressions gives 6%, while the true blended CTR is 210/10,100 = 2.08%. Always compute ratios from summed totals using Pivot Calculated Fields or SUM/SUM.',
            },
            {
              question: 'What makes a great executive marketing dashboard?',
              sampleAnswer:
                'Clarity in under 30 seconds: headline KPI cards with period comparisons at the top, 2–3 purposeful charts (trend over time + channel comparison), conditional formatting to spotlight outliers, and a brief action-oriented insights box.',
            },
          ],
          faqs: [
            {
              question: 'What is the difference between a Pivot Table and a standard SUMIF table?',
              answer:
                'SUMIF tables offer pixel-perfect custom layout for fixed dashboards, while Pivot Tables are much faster for exploratory slicing, date grouping, and rapidly answering ad-hoc questions without writing formulas.',
            },
            {
              question: 'When should I use a Bar chart vs a Line chart?',
              answer:
                'Use a Line chart to show continuous trends across time (days, weeks, months). Use a Bar or Column chart to compare distinct categories (channels, campaigns, landing pages).',
            },
          ],
          lessonSummary:
            'Pivot Tables, Calculated Fields, conditional formatting, purposeful charts, and KPI storytelling turn messy spreadsheet rows into compelling executive marketing reports that guide budget and strategy.',
          quickFormulas: [
            {
              name: 'CTR (Click-Through Rate)',
              formula: '=IF(SUM(Impressions)>0, SUM(Clicks)/SUM(Impressions), 0)',
              note: 'Weighted CTR formatted as percentage (0.00%).',
            },
            {
              name: 'CPC (Cost Per Click)',
              formula: '=IF(SUM(Clicks)>0, SUM(Spend)/SUM(Clicks), 0)',
              note: 'Blended cost for each paid click.',
            },
            {
              name: 'CPL (Cost Per Lead)',
              formula: '=IF(SUM(Leads)>0, SUM(Spend)/SUM(Leads), 0)',
              note: 'Weighted acquisition cost per lead.',
            },
            {
              name: 'ROAS (Return on Ad Spend)',
              formula: '=IF(SUM(Spend)>0, SUM(Revenue)/SUM(Spend), 0)',
              note: 'Revenue generated per $1 spent on ads (format as 0.00"x").',
            },
            {
              name: 'MoM Growth %',
              formula: '=IF(Prev_Month>0, (Current_Month - Prev_Month)/Prev_Month, 0)',
              note: 'Percentage change compared to previous period.',
            },
          ],
          qaItems: buildSixCategoryQA('m9-c2-l1', 'Pivot Tables & Reporting', {
            basic: {
              q: 'What are the four main zones of a Pivot Table?',
              a: 'Rows, Columns, Values, and Filters.',
              ex: 'Put Channel in Rows, Month in Columns, Revenue in Values, and Country in Filters.',
              rw: 'This drag-and-drop structure lets marketers slice thousands of campaign rows in seconds.',
              why: 'Mastering those four areas allows instant cross-tabulation without complex nested formulas.',
            },
            intermediate: {
              q: 'How do you fix the weighted ratio error inside a Pivot Table report?',
              a: 'Use a Calculated Field dividing total numerator by total denominator (e.g., `=Revenue/Spend`) instead of setting Value Field Settings to Average.',
              ex: 'ROAS should sum all revenue first, sum all spend first, then divide once.',
              rw: 'Switching from Average ROAS to Calculated Field ROAS corrected a $12K budget misallocation in a quarterly client report.',
              why: 'Ratios of sums accurately weight high-volume days and campaigns.',
            },
            advanced: {
              q: 'Why is a Combo Chart (Column + Line) useful in paid media reporting?',
              a: 'It lets you visualize volume (Spend in dollars) and efficiency (ROAS or CPL) simultaneously across different y-axis scales.',
              ex: 'Plotting monthly Spend as bars and CPL as a line immediately reveals whether scaling budget caused efficiency to deteriorate.',
              rw: 'Founders spotted diminishing returns in Week 4 when spend doubled (tall bar) while CPL spiked upward (rising line).',
              why: 'Dual-axis visuals connect budget inputs directly to efficiency outcomes.',
            },
            scenario: {
              q: 'A client asks why their LinkedIn Ads tab shows "great" clicks in the report but the CEO feels revenue dropped. How should you respond visually?',
              a: 'Build a Pivot-powered funnel table showing Spend, Clicks, Leads, Qualified Leads (SQLs), Revenue, and ROAS side by side with conditional formatting.',
              ex: 'Adding downstream conversion metrics shifts the narrative from vanity clicks to actual business impact.',
              rw: 'Showing LinkedIn’s high SQL-to-Close rate vs low raw click volume gave leadership the full ROI story.',
              why: 'Decision-makers care about revenue efficiency, not isolated top-of-funnel metrics.',
            },
            interview: {
              q: 'What should you always write beneath the charts on a monthly marketing report?',
              a: 'A concise "Key Insights & Recommendations" section covering What happened, Why it happened, and What action we will take next.',
              ex: 'Numbers explain history; recommendations guide next month’s budget.',
              rw: 'Hiring managers consistently pick analysts who translate dashboards into clear business actions.',
              why: 'Stakeholders value strategic interpretation over raw data dumps.',
            },
            faq: {
              q: 'Why do people warn against using Pie Charts in marketing dashboards?',
              a: 'Human eyes compare lengths (bar charts) far more accurately than angles or slice areas—especially when more than 4–5 categories are close in size.',
              ex: 'Prefer a sorted horizontal bar chart unless comparing 2–3 clear parts of a 100% total.',
              rw: 'Replacing a 9-slice traffic pie chart with a sorted bar chart instantly revealed #2 and #3 channels.',
              why: 'Bar charts communicate rankings and subtle differences accurately.',
            },
          }),
          quickQuizIds: ['q-m9-2'],
        }),
      ],
    },
    {
      id: 'm9-c3',
      moduleId: 'mod-9',
      number: 3,
      title: 'Email Marketing Strategy, Automation & Compliance',
      description:
        'Plan, grow, write, automate, measure, and authenticate high-converting email marketing campaigns while staying 100% compliant with global privacy laws.',
      estimatedHours: 1.5,
      topicsCovered: [
        'Email Strategy & List Building',
        'Lead Magnets & Opt-In Forms',
        'Copywriting, Subject Lines & Campaign Types',
        'Automation Sequences & Segmentation',
        'Metrics (Open Rate, CTR, CTOR, Unsubscribe)',
        'Deliverability (SPF, DKIM, DMARC)',
        'Consent & Compliance (GDPR, CAN-SPAM, DPDP)',
      ],
      lessons: [
        buildLesson({
          id: 'm9-c3-l1',
          moduleId: 'mod-9',
          chapterId: 'm9-c3',
          title: 'Email Marketing Strategy, Automation & Compliance',
          durationMinutes: 90,
          level: 'beginner',
          introduction:
            'Unlike social media algorithms or rising ad auctions, your email list is an **owned audience**. Email consistently delivers one of the highest ROIs in digital marketing because it reaches people who explicitly raised their hand to hear from you. In this lesson, you will learn the full email marketing lifecycle—from ethical list building and high-converting copy to automation, metrics, SPF/DKIM/DMARC authentication, and legal compliance.',
          learningObjectives: [
            'Design an end-to-end email strategy powered by irresistible lead magnets and compliant opt-in forms.',
            'Write engaging subject lines, preview text, and conversion-focused body copy for newsletters, welcome emails, and promotions.',
            'Segment subscriber lists and map automated email flows (Welcome Series, Abandoned Cart, Re-engagement).',
            'Measure and diagnose campaign health using Delivery Rate, Open Rate, CTR, CTOR, Bounce Rate, and Unsubscribe Rate.',
            'Explain email deliverability authentication (SPF, DKIM, DMARC) and comply with GDPR, CAN-SPAM, and DPDP consent standards.',
          ],
          meaningAndDefinition:
            'Email marketing is the strategic use of permission-based email messages to build trust, nurture leads, drive repeat sales, and retain customers. Deliverability is the likelihood that your emails land in the primary inbox rather than the spam folder—driven by technical authentication, sender reputation, and subscriber engagement.',
          detailedExplanation: [
            'List Building, Lead Magnets & Opt-In Forms: Never buy email lists—purchased lists ruin sender reputation, spike spam complaints, and violate privacy laws. Instead, offer high-value Lead Magnets (checklists, free templates, mini-courses, discount codes, calculators, webinars) behind clear Opt-In Forms (embedded blog forms, timed/exit-intent pop-ups, dedicated landing pages, or checkout opt-in checkboxes). Use Double Opt-In (confirmation click) when list quality and strict GDPR compliance matter most.',
            'Email Copywriting & Subject Lines: Your email must win two clicks: first the open (Subject Line + Preview Text + Sender Name), then the click inside (Body Copy + single clear CTA). Keep subject lines 35–50 characters so mobile screens don’t cut them off. Complement—don’t repeat—the subject line with preview text. Use proven frameworks like PAS (Problem–Agitate–Solve) or AIDA (Attention–Interest–Desire–Action), short 1–2 sentence paragraphs, conversational tone, and one unmistakable call-to-action button.',
            'Core Campaign Types: (1) Newsletters — consistent value-first updates (tips, curated links, stories) that build authority; (2) Welcome Emails — triggered immediately after signup when engagement is highest (typically 40–60%+ open rates); (3) Promotional Campaigns — time-bound offers, launches, or seasonal sales; (4) Transactional Emails — receipts, password resets, shipping alerts.',
            'Automation & Segmentation: Sending the exact same blast to everyone drives unsubscribes. Segmentation groups subscribers by behavior (opened, clicked, purchased), interests, lifecycle stage (new lead vs VIP customer), or geography. Automation triggers relevant sequences automatically—for example: Welcome Series (Day 0 deliver lead magnet, Day 2 story/value, Day 5 social proof + soft offer), Abandoned Cart (1 hr reminder, 24 hr benefit/FAQ, 48 hr incentive), and Sunset/Re-engagement flows to remove inactive contacts.',
            'Email Metrics & Diagnosis: Track Delivery Rate (>98%), Open Rate (note: Apple Mail Privacy Protection inflates opens, so treat trends directionally!), Click-Through Rate / CTR (`Clicks ÷ Delivered`), Click-to-Open Rate / CTOR (`Clicks ÷ Opens`—measures copy relevance), Bounce Rate (hard bounces = invalid address, remove immediately; soft bounces = temporary full inbox), Unsubscribe Rate (<0.5% target), and Spam Complaint Rate (<0.1% strictly enforced by Gmail/Yahoo).',
            'Deliverability (SPF, DKIM, DMARC): Major mailbox providers (Google, Yahoo) require bulk senders to authenticate their sending domain using DNS records: SPF (Sender Policy Framework — lists which IP addresses/servers are allowed to send for your domain), DKIM (DomainKeys Identified Mail — adds a cryptographic digital signature proving the email wasn’t tampered with), and DMARC (Domain-based Message Authentication, Reporting & Conformance — tells receiving servers what to do if SPF/DKIM fail: none, quarantine, or reject).',
            'Consent & Legal Compliance: Under CAN-SPAM (US), GDPR (EU), and India’s DPDP Act, permission and transparency are non-negotiable. Always obtain explicit opt-in consent (no pre-checked boxes under GDPR), include your valid physical mailing address in the footer, never use deceptive subject lines or sender names, and provide a working one-click Unsubscribe link that honors requests promptly.',
          ],
          importantTerminology: [
            {
              term: 'Lead Magnet',
              definition:
                'A free, high-value resource offered in exchange for a visitor’s email address and permission to contact them.',
              example: 'A "20-Point SEO Launch Checklist" PDF or "15% Off First Order" coupon.',
            },
            {
              term: 'Double Opt-In',
              definition:
                'A two-step signup process requiring subscribers to click a confirmation link in an email before joining your active list.',
              example: 'Prevents typo emails, spam bots, and unverified addresses from hurting deliverability.',
            },
            {
              term: 'SPF / DKIM / DMARC',
              definition:
                'Three DNS authentication protocols verifying that an email legitimately came from your domain and was not forged or altered.',
              example: 'SPF verifies approved servers; DKIM adds a signed seal; DMARC enforces policy on failures.',
            },
            {
              term: 'CTOR (Click-to-Open Rate)',
              definition:
                'Unique clicks divided by unique opens—measures how compelling the email’s body copy, design, and CTA were to people who opened it.',
              example: '40 clicks ÷ 200 opens = 20% CTOR.',
            },
            {
              term: 'Hard Bounce vs Soft Bounce',
              definition:
                'A hard bounce is a permanent failure (fake or deleted email); a soft bounce is temporary (full inbox or server down).',
              example: 'Always suppress hard bounces immediately to protect sender reputation.',
            },
            {
              term: 'Segmentation',
              definition:
                'Dividing your email audience into smaller targeted groups based on behavior, demographics, or purchase history.',
              example: 'Sending "Pro Tips" only to returning buyers while sending "First Order 10% Off" to non-buyers.',
            },
          ],
          howItWorks: [
            'Define your campaign goal (list growth, nurture, launch sales, or retention) and authenticate your sending domain (`SPF`, `DKIM`, `DMARC`).',
            'Create a focused Lead Magnet and connect an opt-in form on your website/landing page to your email platform (e.g., Mailchimp).',
            'Tag incoming subscribers by signup source and trigger an automated Welcome Email sequence immediately.',
            'Plan a balanced content calendar (roughly 70–80% value/education, 20–30% promotional offers) and segment active vs inactive subscribers.',
            'Write clear subject lines + preview text, test links across mobile and desktop, verify unsubscribe + address footer, and send (or A/B test subject lines).',
            'Review campaign metrics 48–72 hours post-send, clean hard bounces, and refine next week’s copy and segmentation.',
          ],
          whyBusinessesUseIt: [
            'Owns the customer relationship independently of social media algorithm changes or rising ad CPCs.',
            'Delivers scalable, personalized nurturing 24/7 via automated lifecycle sequences.',
            'Drives repeat purchases and reduces cart abandonment at minimal incremental cost.',
            'Enables crisp A/B testing of messaging, offers, and positioning before scaling paid ads.',
          ],
          typesAndCategories: [
            {
              name: 'Welcome Sequence (Automation)',
              description: '3–5 emails triggered immediately after someone subscribes.',
              example: 'Deliver freebie → Brand story → Case study/FAQ → Introductory offer.',
            },
            {
              name: 'Newsletter (Value Broadcast)',
              description: 'Recurring weekly/bi-weekly educational or curated email.',
              example: 'Weekly "Marketing Tuesday" digest with 3 tips, 1 tool, and 1 template.',
            },
            {
              name: 'Promotional / Launch Campaign',
              description: 'Goal-driven emails highlighting offers, product drops, or webinar deadlines.',
              example: '48-hour flash sale announcement + final 6-hour reminder to non-openers.',
            },
            {
              name: 'Re-engagement / Sunset Flow',
              description: 'Targets subscribers inactive for 90–180 days to win them back or prune them.',
              example: '"Still want our tips? Click here to stay subscribed."',
            },
          ],
          realWorldExamples: [
            {
              brandOrScenario: 'Independent Coffee Roaster — Automated Welcome Series',
              context:
                'First-time website visitors browsed single-origin beans and left without buying.',
              outcome:
                'Adding a "10% Off + Brew Guide" opt-in popup connected to a 3-email Mailchimp welcome flow generated 58% Email 1 open rate, 7.2% CTR, and converted 9% of new subscribers into paying customers within 7 days.',
              isSimulated: true,
            },
            {
              brandOrScenario: 'B2B Agency — Deliverability Rescue via SPF/DKIM/DMARC',
              context:
                'A growing agency’s cold and newsletter emails suddenly started landing in Gmail Spam after scaling volume.',
              outcome:
                'Adding missing DKIM and DMARC DNS records, removing 1,800 unengaged contacts, and switching to a clean opt-in segment lifted inbox placement from ~62% to 97% within three weeks.',
              isSimulated: true,
            },
          ],
          professionalUseCases: [
            'Running automated Welcome, Post-Purchase, and Abandoned Cart revenue engines for ecommerce brands.',
            'Publishing authority-building weekly newsletters for SaaS, creators, and consulting firms.',
            'Nurturing webinar registrants with reminders and replay sequences to boost show-up rates.',
            'Maintaining clean, compliant subscriber hygiene and domain authentication for clients.',
          ],
          toolsRequired: [
            {
              name: 'Mailchimp',
              cost: 'Freemium',
              purpose: 'Audience lists, tags/segments, opt-in forms, email builder, A/B testing, and analytics reports.',
            },
            {
              name: 'Google Sheets',
              cost: 'Free',
              purpose: 'Planning email content calendars, cleaning subscriber CSVs, and tracking campaign KPI trends.',
            },
          ],
          toolTutorials: [
            {
              toolName: 'Mailchimp — Build a Newsletter, Tag Segment & Compliance Footer',
              costType: 'Freemium',
              requiresLiveAccount: true,
              steps: [
                'Create a free Mailchimp account and inspect your `Audience > All contacts` list (or import your cleaned CSV with explicit opt-in status).',
                'Create tags like `lead-magnet-checklist` and `newsletter-only`, then build a Segment filtering `Tag is lead-magnet-checklist`.',
                'Click `Create > Regular email`: enter a clear `To` segment, authentic `From` name + domain email, a 40-character Subject Line, and distinct Preview Text.',
                'Design a mobile-friendly single-column layout: Brand logo → Hook headline → Short copy (PAS framework) → One high-contrast CTA button → Physical address + `*|UNSUB|*` unsubscribe merge tag footer.',
                'Send yourself a test email, check links and mobile rendering, then schedule or send. Note: Free Mailchimp accounts cover practice designs, while automated multi-step journeys may require a trial/paid plan or drafting your sequence storyboard.',
              ],
              outputPreview: 'Sent Campaign Summary: Delivered 99.1% | Opens 38.4% | CTR 4.8% | CTOR 12.5% | Unsub 0.2%',
            },
          ],
          practicalDemonstration: {
            title: '3-Email Welcome Sequence Blueprint for a Fitness App',
            scenario:
              'A beginner signs up for a free "7-Day Home Workout PDF" lead magnet.',
            steps: [
              'Email 1 (Immediate — Trigger: Signup): Subject: "Your 7-Day Workout PDF is inside" | Deliver PDF link + welcome expectations + ask 1 reply question ("What’s your #1 fitness goal?").',
              'Email 2 (Day 2): Subject: "The #1 mistake beginners make in Week 1" | Teach quick value using PAS copy + short member transformation story + soft link to app free trial.',
              'Email 3 (Day 5): Subject: "Ready to keep the streak going?" | Address objections (time/equipment), offer 14-day free trial CTA + clear unsubscribe footer.',
            ],
            sampleOutput:
              'Sequence KPIs (Benchmark Targets):\n- Email 1: 55% Open | 18% CTR\n- Email 2: 42% Open | 5.5% CTR\n- Email 3: 36% Open | 4.8% CTR | Unsub < 0.4%',
            note: 'Sample benchmarks are educational ranges for simulated planning.',
          },
          handsOnAssignment: {
            title: 'Draft a Newsletter & 3-Part Welcome Email Sequence',
            instructions: [
              'Choose a niche brand and design 1 Lead Magnet + opt-in form wireframe headline/subheadline.',
              'Write 1 full Newsletter (with 2 subject line A/B options, preview text, body copy, CTA button, and compliant footer).',
              'Write a complete 3-email Welcome Sequence (Immediate, Day 2, Day 5) mapping trigger, goal, segment, subject line, and copy.',
              'Document the SPF, DKIM, and DMARC checks you would complete before launching at scale.',
            ],
            deliverable: 'Mailchimp draft screenshot/preview link + structured sequence document.',
            estimatedMinutes: 40,
          },
          expectedPracticalOutput:
            'A complete, mobile-friendly newsletter and 3-email welcome blueprint with clear PAS/AIDA copy, compelling subject lines, distinct preview text, single CTA focus, and legal compliance elements.',
          commonMistakes: [
            'Buying or scraping email lists without explicit user consent.',
            'Sending from a personal `@gmail.com` address instead of an authenticated custom domain (`SPF/DKIM/DMARC`).',
            'Cramming 5 competing CTAs and heavy image-only graphics into one email (breaks when images are blocked).',
            'Ignoring unengaged contacts for years, dragging down sender reputation and inbox placement.',
            'Forgetting preview text so the inbox displays "View this email in your browser" instead of a hook.',
          ],
          bestPractices: [
            'Keep subject lines concise (35–50 chars) and write preview text that extends the curiosity or value.',
            'Follow a 60% text / 40% image ratio with descriptive `ALT` text and live HTML CTA buttons.',
            'Prune or sunset inactive contacts every 90–180 days to keep engagement strong and costs low.',
            'Maintain spam complaint rates strictly below 0.1% and include effortless one-click unsubscribe.',
          ],
          interviewQuestions: [
            {
              question: 'Explain SPF, DKIM, and DMARC in plain English.',
              sampleAnswer:
                'They are three DNS security records that prove your emails are authentic. SPF lists which servers are allowed to send email for your domain; DKIM attaches a cryptographic signature proving the email wasn’t altered in transit; and DMARC instructs mailbox providers what to do if either check fails—none, quarantine to spam, or reject completely.',
            },
            {
              question: 'Why is Click-to-Open Rate (CTOR) important alongside Open Rate?',
              sampleAnswer:
                'Open rate reflects your sender reputation, subject line, and timing—though Apple Mail Privacy Protection can inflate it. CTOR divides clicks by opens, isolating how persuasive your actual email message, layout, and CTA were to readers who opened it.',
            },
          ],
          faqs: [
            {
              question: 'Is email marketing dead because of WhatsApp and Instagram?',
              answer:
                'No—email remains one of the highest-ROI channels for ecommerce, SaaS, B2B, and creators because it is searchable, algorithm-free, fully owned by the brand, and ideal for long-form education and automation.',
            },
            {
              question: 'What is a good open rate and CTR for beginners?',
              answer:
                'While benchmarks vary by industry, healthy lists generally see 25%–40% open rates (higher for welcome emails), 2%–5% CTR, 10%–20% CTOR, and under 0.5% unsubscribe rate.',
            },
          ],
          lessonSummary:
            'High-performing email marketing combines permission-based list growth, crisp mobile-friendly copywriting, behavioral segmentation and automation, metric-driven optimization (CTR/CTOR/Bounce/Unsub), DNS authentication (SPF/DKIM/DMARC), and strict legal compliance.',
          quickFormulas: [
            {
              name: 'Delivery Rate',
              formula: '=(Emails_Sent - Bounces) / Emails_Sent',
              note: 'Target > 98%. Drop means list quality or authentication issue.',
            },
            {
              name: 'Open Rate',
              formula: '=Unique_Opens / Delivered_Emails',
              note: 'Measures subject line, sender trust, and preview text (watch trend directionally).',
            },
            {
              name: 'Click-Through Rate (CTR)',
              formula: '=Unique_Clicks / Delivered_Emails',
              note: 'Percentage of delivered recipients who clicked a link.',
            },
            {
              name: 'Click-to-Open Rate (CTOR)',
              formula: '=Unique_Clicks / Unique_Opens',
              note: 'Measures body copy, offer relevance, and CTA strength.',
            },
            {
              name: 'Unsubscribe Rate',
              formula: '=Unsubscribes / Delivered_Emails',
              note: 'Keep below 0.5%; spikes signal poor relevance or excessive frequency.',
            },
            {
              name: 'Bounce Rate',
              formula: '=(Hard_Bounces + Soft_Bounces) / Emails_Sent',
              note: 'Keep below 2%; remove hard bounces immediately.',
            },
            {
              name: 'Revenue Per Email (RPE)',
              formula: '=Campaign_Revenue / Delivered_Emails',
              note: 'Connects email sends directly to commercial value.',
            },
          ],
          qaItems: buildSixCategoryQA('m9-c3-l1', 'Email Marketing', {
            basic: {
              q: 'Why should marketers never purchase third-party email lists?',
              a: 'Purchased lists lack explicit consent, contain stale addresses and spam traps, trigger high complaints, destroy domain reputation, and violate GDPR/DPDP/CAN-SPAM rules.',
              ex: 'Even a 0.3% spam complaint rate can get your sending domain throttled or blacklisted by Gmail.',
              rw: 'A startup bought 10,000 emails, hit a 14% bounce rate on send #1, and got its Mailchimp account suspended.',
              why: 'Permission-based organic growth protects both inbox placement and legal standing.',
            },
            intermediate: {
              q: 'What is the difference between a Broadcast Newsletter and an Automated Sequence?',
              a: 'A broadcast is sent once at a chosen date/time to a selected segment; an automated sequence sends triggered emails individually to each user based on an action or elapsed time.',
              ex: 'A Black Friday promo is a broadcast; a 3-email Welcome Series triggered upon signup is an automation.',
              rw: 'Brands often earn 30%–40% of total email revenue from just 3 always-on automated flows.',
              why: 'Automation delivers timely, contextual messages at scale without manual sending.',
            },
            advanced: {
              q: 'How do SPF, DKIM, and DMARC work together to protect deliverability?',
              a: 'SPF authorizes approved sending servers via DNS, DKIM cryptographically signs each email header, and DMARC tells receiving servers how to handle emails failing SPF or DKIM while sending diagnostic reports.',
              ex: 'Without DMARC, spoofers can impersonate your domain to send phishing messages, damaging recipient trust.',
              rw: 'Bulk senders targeting Gmail/Yahoo must have SPF, DKIM, and DMARC configured properly to avoid automatic spam filtering.',
              why: 'Together they establish verified domain identity and prevent email spoofing.',
            },
            scenario: {
              q: 'Your promotional email hit a 44% Open Rate, yet only 0.4% CTR (0.9% CTOR). What broke and how do you fix it?',
              a: 'The subject line attracted opens, but the body copy, offer, CTA placement, or audience-message match disappointed readers after opening.',
              ex: 'Possible fixes: align the offer directly with the subject line promise, cut cluttered text, use one unmistakable CTA button, and test sending to a more relevant segment.',
              rw: 'Changing a vague newsletter link ("Read more") into a benefit button ("Claim 20% Off Starter Kit") raised CTOR from 2.1% to 11.4%.',
              why: 'High Open + Low CTOR isolates the problem to email body content or offer alignment.',
            },
            interview: {
              q: 'Which metrics matter most for diagnosing email health today?',
              a: 'CTR, CTOR, Conversion Rate / Revenue per Email, Bounce Rate, Unsubscribe Rate, and Spam Complaint Rate—treating Open Rate as a directional trend due to Apple Mail Privacy Protection.',
              ex: 'Revenue and clicks prove real user intent far better than machine-prefetched opens.',
              rw: 'Top lifecycle marketers tie every flow back to revenue generated and list retention.',
              why: 'Focusing on engagement and revenue avoids optimizing vanity metrics.',
            },
            faq: {
              q: 'How often should a business email its list?',
              a: 'Consistency matters more than volume: most brands perform best starting at 1 high-value email per week, scaling to 2–3x/week only when engagement stays healthy and unsubscribes remain under 0.5%.',
              ex: 'Always set clear expectations on the opt-in form ("One practical tip every Thursday").',
              rw: 'Brands that vanish for 4 months often see spikes in spam complaints when they suddenly email again.',
              why: 'Predictable, useful cadence trains subscribers to recognize and open your emails.',
            },
          }),
          quickQuizIds: ['q-m9-3'],
        }),
      ],
    },
    {
      id: 'm9-c4',
      moduleId: 'mod-9',
      number: 4,
      title: 'CRM Fundamentals & Sales Pipelines',
      description:
        'Connect marketing directly to sales revenue by organizing contacts, tracking lead progression, managing follow-ups, segmenting customers, and forecasting deals inside HubSpot CRM.',
      estimatedHours: 1.5,
      topicsCovered: [
        'CRM Fundamentals & Value',
        'Lead Management & Qualification (MQL/SQL)',
        'Contact & Company Management',
        'Sales Pipeline Stages & Forecasting',
        'Customer Segmentation',
        'Follow-Up Tracking & SLAs',
        'CRM Reporting & Attribution',
      ],
      lessons: [
        buildLesson({
          id: 'm9-c4-l1',
          moduleId: 'mod-9',
          chapterId: 'm9-c4',
          title: 'CRM Fundamentals & Sales Pipelines',
          durationMinutes: 90,
          level: 'beginner',
          introduction:
            'Generating leads via ads or email means nothing if sales reps forget to call them back or track conversations in scattered WhatsApp chats and sticky notes. A **CRM (Customer Relationship Management)** system serves as the single central hub connecting marketing campaigns, lead records, sales deals, follow-up reminders, and closed revenue.',
          learningObjectives: [
            'Explain how a CRM replaces messy spreadsheets and unifies marketing, sales, and support teams.',
            'Organize Contact, Company, Deal, and Activity records accurately using HubSpot CRM fundamentals.',
            'Design a clear, stage-based Sales Pipeline with exit criteria and deal win probabilities.',
            'Segment CRM contacts by lifecycle stage, source, and fit, and manage disciplined follow-up tasks.',
            'Interpret core CRM reports: stage-to-stage conversion rates, weighted pipeline forecast, sales velocity, and source attribution.',
          ],
          meaningAndDefinition:
            'A CRM (Customer Relationship Management) platform is a centralized database that stores every interaction a business has with leads and customers—emails, calls, meetings, notes, form submissions, and deal values—alongside a visual sales pipeline showing exactly where each revenue opportunity stands.',
          detailedExplanation: [
            'Core CRM Architecture (Objects & Associations): Modern CRMs like HubSpot organize data into four linked objects: (1) Contacts (individual people—name, email, phone, job title, lifecycle stage, lead source), (2) Companies (the organizations they work for—domain, industry, size), (3) Deals (active revenue opportunities tracked through your sales pipeline with amount and expected close date), and (4) Tickets/Activities (logged calls, emails, meetings, tasks, and notes).',
            'Lead Management & Qualification: Not every inquiry is ready to buy immediately. Track contacts cleanly across lifecycle stages: `Subscriber` → `Lead` → `MQL` (Marketing Qualified Lead — showed strong engagement like pricing page + demo form) → `SQL` (Sales Qualified Lead — validated fit/budget/need by sales) → `Opportunity` → `Customer`. Use simple lead scoring (e.g., +15 points for pricing page visit, +30 for demo request, +10 for matching target job title) to prioritize hot leads first.',
            'Contact Management Hygiene: Assign one clear Lead Owner to every contact, standardize custom properties (dropdowns instead of free-text), deduplicate records by email address, log every touchpoint immediately, and capture original `Lead Source` (Google Ads, Organic SEO, Referral, Email) so marketing can prove ROI.',
            'Sales Pipeline Design: A pipeline is a visual Kanban board of sequential buying stages from first qualified conversation to Closed Won / Closed Lost. Every stage must have clear exit criteria and a probability percentage—for example: `New Lead (10%)` → `Contacted (20%)` → `Qualified / Discovery Done (40%)` → `Proposal Sent (65%)` → `Negotiation (80%)` → `Closed Won (100%)` / `Closed Lost (0%)`. Never move a deal forward on gut feeling—only when the buyer completes the milestone.',
            'Follow-Up Tracking & Speed-to-Lead: Research consistently shows contacting an inbound lead within 5 minutes dramatically increases qualification odds compared to waiting 24 hours. Use CRM Tasks, automated reminders, and email templates so zero hot leads fall through the cracks. Standardize a follow-up cadence (e.g., Call/Email Day 1, Value follow-up Day 3, Case study Day 7, Breakup check-in Day 14).',
            'Customer Segmentation & CRM Reporting: Create dynamic Active Lists inside HubSpot—such as "All MQLs from Meta Ads not contacted in 48 hours" or "Closed-Won Customers for referral upsell email". Use CRM dashboards to monitor: Total Open Pipeline, Weighted Forecast (`Deal Value × Stage Probability`), Stage-to-Stage Conversion Rates (spot bottlenecks), Win Rate, Average Sales Cycle length, and Revenue by Marketing Source.',
          ],
          importantTerminology: [
            {
              term: 'MQL vs SQL',
              definition:
                'An MQL (Marketing Qualified Lead) meets marketing engagement/fit criteria; an SQL (Sales Qualified Lead) has been vetted by sales as ready for active pitching.',
              example: 'Downloading a brochure + pricing PDF = MQL; confirming budget and timeline on a discovery call = SQL.',
            },
            {
              term: 'Sales Pipeline',
              definition:
                'A structured visual sequence of deal stages representing where every active sales opportunity sits in the buyer journey.',
              example: 'New Lead → Discovery → Proposal Sent → Negotiation → Closed Won / Closed Lost.',
            },
            {
              term: 'Weighted Pipeline Value',
              definition:
                'Each open deal’s value multiplied by its stage win probability, giving a realistic revenue forecast.',
              example: 'A $10,000 deal at Proposal Sent (60% probability) equals $6,000 weighted forecast.',
            },
            {
              term: 'Lead Source Attribution',
              definition:
                'Recording which marketing channel originally generated a contact or closed deal inside the CRM.',
              example: 'Attributing a $25,000 B2B contract back to the "Google Ads — CRM Software" campaign.',
            },
            {
              term: 'Closed Lost Reason',
              definition:
                'A required dropdown tag explaining why a deal was lost (Price, Timing, Chose Competitor, No Budget, Ghosted).',
              example: 'Revealing that 45% of lost deals cited "Missing feature X" informs product and ad messaging.',
            },
          ],
          howItWorks: [
            'Connect website lead forms and email campaigns to automatically create Contact records tagged with original `Lead Source`.',
            'Enrich and deduplicate contacts, associate them with Company records, and assign Lifecycle Stages + Lead Owners.',
            'Create an active Deal record once a lead expresses buying intent, setting Amount, Close Date, and starting Pipeline Stage.',
            'Execute disciplined follow-up tasks (calls, emails, reminders) and log notes/outcomes on the contact timeline.',
            'Advance deals only when milestone exit criteria are met; record mandatory `Closed Lost Reason` tags for lost deals.',
            'Review weekly CRM reporting dashboards to fix pipeline bottlenecks, forecast revenue accurately, and report marketing ROI by source.',
          ],
          whyBusinessesUseIt: [
            'Prevents dropped leads and forgotten follow-ups when sales reps get busy or change roles.',
            'Creates 100% visibility across the company so leaders know expected revenue weeks in advance.',
            'Closes the marketing-to-sales loop by proving which channels generate real paying customers—not just cheap clicks.',
            'Powers targeted post-sale retention, upsell, and referral email campaigns via rich customer segmentation.',
          ],
          typesAndCategories: [
            {
              name: 'Operational CRM',
              description: 'Automates daily sales pipelines, contact logs, tasks, and email follow-ups.',
              example: 'HubSpot CRM, Pipedrive, Zoho CRM.',
            },
            {
              name: 'Marketing-Integrated CRM',
              description: 'Connects ad clicks, email opens, website visits, and lead scoring directly to deals.',
              example: 'HubSpot Marketing + Sales Hub, ActiveCampaign.',
            },
            {
              name: 'Analytical CRM Reporting',
              description: 'Aggregates historical deals, win rates, cycle time, and source attribution.',
              example: 'Weighted forecast dashboard & Lost-Reason breakdown.',
            },
          ],
          realWorldExamples: [
            {
              brandOrScenario: 'B2B Digital Agency — Fixing Forgotten Proposals',
              context:
                'Founders tracked 25 active client proposals in memory and Google Docs; nearly half went silent without structured follow-up.',
              outcome:
                'Moving all prospects into a 6-stage HubSpot CRM pipeline with automated 3-day follow-up tasks lifted proposal win rate from 21% to 34% in one quarter.',
              isSimulated: true,
            },
            {
              brandOrScenario: 'Private Clinic — Connecting Lead Source to Bookings',
              context:
                'Marketing couldn’t prove whether Instagram or Google Search drove higher-value patient consultations.',
              outcome:
                'Logging `Lead Source` and consultation value inside HubSpot CRM revealed Google Search generated 2.8x higher booking revenue per lead, redirecting ad budget profitably.',
              isSimulated: true,
            },
          ],
          professionalUseCases: [
            'Setting up HubSpot CRM pipelines, properties, and intake forms for small businesses and agencies.',
            'Managing lead handoffs between digital marketers and sales teams using clear MQL/SQL rules.',
            'Building weekly pipeline health and revenue attribution reports for founders.',
            'Creating segmented customer lists for personalized Mailchimp/HubSpot email follow-ups.',
          ],
          toolsRequired: [
            {
              name: 'HubSpot CRM',
              cost: 'Freemium',
              purpose: 'Free contacts, companies, visual Kanban deal pipeline, task queues, notes, and starter dashboards.',
            },
            {
              name: 'Google Sheets',
              cost: 'Free',
              purpose: 'Preparing clean CSV imports and building custom weighted pipeline forecasting models.',
            },
          ],
          toolTutorials: [
            {
              toolName: 'HubSpot CRM — Set Up Contacts, Deals Pipeline & Follow-Up Tasks',
              costType: 'Freemium',
              requiresLiveAccount: true,
              steps: [
                'Sign up for free HubSpot CRM (`hubspot.com/products/crm`) and go to `CRM > Contacts`.',
                'Import 10–15 cleaned fictional contacts (First Name, Last Name, Email, Company, Lead Source, Lifecycle Stage) via CSV.',
                'Navigate to `CRM > Deals > Board View` and customize pipeline stages: New Lead (10%), Contacted (20%), Qualified (40%), Proposal Sent (65%), Negotiation (80%), Closed Won (100%), Closed Lost (0%).',
                'Create 8 Deals linked to your contacts with realistic dollar amounts and close dates; drag them across stages to test forecasting.',
                'Open a Deal, log a sample Call Note, and click `Tasks > Create task` to schedule a follow-up reminder 3 days out.',
                'Open `Reporting > Dashboards` to view Open Deals by Stage, Deal Forecast, and Source Breakdown.',
              ],
              outputPreview: 'Pipeline: 8 Active Deals | Total Open: $24,500 | Weighted Forecast: $11,950 | Tasks Due: 4',
            },
          ],
          practicalDemonstration: {
            title: 'End-to-End Marketing-to-CRM Revenue Flow',
            scenario:
              'A prospective SaaS client clicks a Google Ad, downloads a Case Study via email opt-in, and books a demo call for a $5,000/year subscription.',
            steps: [
              'Lead enters as Contact (`Lifecycle: Subscriber` → `MQL`, `Original Source: Google Ads`).',
              'Automated Welcome/Nurture email fires delivering the Case Study and inviting them to book a call.',
              'Prospect books discovery call → Sales marks `SQL`, creates Deal `$5,000` in stage `Qualified (40%)` (Weighted Forecast: `$2,000`).',
              'Proposal sent (`65%`) with follow-up task scheduled in 48 hours → Deal moves to `Closed Won (100%)`.',
              'CRM report automatically credits `$5,000` closed revenue back to `Google Ads` + Email Nurture.',
            ],
            sampleOutput:
              'Pipeline Stage Summary:\n- New Lead (10%): 3 deals ($9,000 total | $900 weighted)\n- Qualified (40%): 2 deals ($10,000 total | $4,000 weighted)\n- Proposal Sent (65%): 2 deals ($8,000 total | $5,200 weighted)\n- Closed Won (100%): 1 deal ($5,000 realized)',
            note: 'Simulated CRM workflow for practice.',
          },
          handsOnAssignment: {
            title: 'Build a Complete CRM Sales Pipeline & Forecast Sheet',
            instructions: [
              'Set up a HubSpot CRM free workspace (or structured Sheets CRM backup if no account is used).',
              'Create 15 fictional Contacts with consistent Lead Source, Lifecycle Stage, and Company associations.',
              'Add 8–10 Deals distributed across all pipeline stages with realistic values, follow-up tasks, and call notes.',
              'Calculate Total Open Pipeline, Weighted Forecast, Win Rate, and Revenue by Lead Source.',
            ],
            deliverable: 'HubSpot CRM pipeline screenshots + follow-up log + reporting summary table.',
            estimatedMinutes: 40,
          },
          expectedPracticalOutput:
            'A clean, active Kanban sales pipeline where every deal has a linked contact, value, expected close date, next scheduled task, and accurate weighted forecast calculation.',
          commonMistakes: [
            'Leaving stale dead deals sitting in "Proposal Sent" forever, inflating the revenue forecast.',
            'Skipping `Lead Source` and `Closed Lost Reason` fields, making ROI and objection analysis impossible.',
            'Creating duplicate contacts because email validation or import deduplication wasn’t checked.',
            'Moving deals between stages without clear buyer milestone criteria.',
            'Treating CRM as passive storage instead of setting a "Next Action Task" on every open deal.',
          ],
          bestPractices: [
            'Enforce the golden CRM rule: **every open deal must have a future follow-up task date.**',
            'Define crisp, objective exit criteria for every pipeline stage.',
            'Require standardized dropdowns for Lead Source and Closed Lost Reason.',
            'Run a 15-minute weekly pipeline hygiene review to close stagnant deals and update probabilities.',
          ],
          interviewQuestions: [
            {
              question: 'How does a CRM help a digital marketer prove ROI?',
              sampleAnswer:
                'Ad platforms only show clicks and raw form fills. By capturing original Lead Source inside the CRM and tracking those contacts all the way to Closed Won deals, marketers can prove exact revenue, customer acquisition cost, and ROAS by channel rather than guessing from vanity leads.',
            },
            {
              question: 'What is the difference between Total Pipeline Value and Weighted Pipeline Value?',
              sampleAnswer:
                'Total Pipeline Value sums the full dollar amount of all open deals regardless of stage. Weighted Pipeline Value multiplies each deal by its stage win probability (e.g., $10,000 × 40% = $4,000), producing a much more realistic revenue forecast.',
            },
          ],
          faqs: [
            {
              question: 'When should a small business switch from Google Sheets to HubSpot CRM?',
              answer:
                'As soon as more than one person talks to leads, follow-ups start slipping, or you exceed ~50–100 active contacts/deals per month. Because HubSpot CRM has a generous free tier, starting early builds clean habits immediately.',
            },
            {
              question: 'Can a CRM work alongside Mailchimp?',
              answer:
                'Yes—Mailchimp integrates cleanly with HubSpot and many CRMs, letting marketing run polished newsletters/automations while sales manages pipeline deals and call logs seamlessly.',
            },
          ],
          lessonSummary:
            'A well-maintained CRM connects every lead from marketing source through structured qualification (MQL/SQL), disciplined pipeline stages, timely follow-up tasks, customer segmentation, and reliable weighted revenue reporting.',
          quickFormulas: [
            {
              name: 'Weighted Pipeline Value',
              formula: '=SUMPRODUCT(Deal_Values, Stage_Probabilities)',
              note: 'Realistic revenue forecast weighting each open deal by win likelihood.',
            },
            {
              name: 'Win Rate %',
              formula: '=Closed_Won_Deals / (Closed_Won_Deals + Closed_Lost_Deals)',
              note: 'Percentage of decided opportunities won.',
            },
            {
              name: 'Lead-to-MQL Rate',
              formula: '=Total_MQLs / Total_Leads',
              note: 'Measures lead quality driven by marketing campaigns.',
            },
            {
              name: 'Sales Velocity',
              formula: '=(Open_Opportunities * Avg_Deal_Value * Win_Rate) / Sales_Cycle_Days',
              note: 'Average revenue generated per day moving through the pipeline.',
            },
            {
              name: 'Stage Conversion Rate',
              formula: '=Deals_Advancing_To_Next_Stage / Deals_In_Current_Stage',
              note: 'Identifies exactly where prospects drop out of your sales funnel.',
            },
          ],
          qaItems: buildSixCategoryQA('m9-c4-l1', 'CRM & Sales Pipeline', {
            basic: {
              q: 'What are the core objects inside a modern CRM like HubSpot?',
              a: 'Contacts (people), Companies (organizations), Deals (revenue opportunities), and Activities/Tasks (calls, emails, notes, reminders).',
              ex: 'Linking Sarah (Contact) to Acme Corp (Company) and "$8,000 Retainer" (Deal) keeps every interaction connected.',
              rw: 'When an account manager takes over a client, they read the entire Deal timeline in 2 minutes.',
              why: 'Relational CRM objects eliminate scattered notes and duplicated client records.',
            },
            intermediate: {
              q: 'Why must every open deal have a scheduled next-action task?',
              a: 'Without a dated follow-up reminder, promising opportunities quietly go cold when reps get busy.',
              ex: 'A "Proposal Sent" deal should automatically have a task like "Follow up on questions — 3 days out."',
              rw: 'Teams enforcing the zero-orphan-deal rule routinely see immediate jumps in close rates.',
              why: 'Actionable tasks turn a CRM from a passive archive into a revenue execution engine.',
            },
            advanced: {
              q: 'How does Sales Velocity help a business grow revenue without necessarily buying more leads?',
              a: 'Because `Sales Velocity = (Opportunities × Avg Deal Size × Win Rate) ÷ Cycle Length`, improving win rate, raising order value, or shortening cycle days directly boosts daily revenue.',
              ex: 'Cutting sales cycle from 60 days to 45 days increases revenue velocity by 33% using the exact same lead volume.',
              rw: 'Adding automated email objection-handling cut demo-to-close time by 12 days for a SaaS team.',
              why: 'Decomposing revenue into 4 levers reveals cheaper growth opportunities than just spending more on ads.',
            },
            scenario: {
              q: 'Your team has 30 deals stuck in "Proposal Sent" for over 45 days, making the forecast look great even though cash isn’t coming in. What should you do?',
              a: 'Audit every stale deal immediately: trigger a concise breakup/check-in email, disqualify unresponsive prospects to Closed Lost with a reason tag, and tighten stage exit criteria.',
              ex: 'A clean, honest $40K pipeline beats an inflated $180K zombie pipeline.',
              rw: 'Monthly pipeline hygiene reviews give founders realistic hiring and cash-flow forecasts.',
              why: 'Unqualified zombie deals distort weighted forecasts and waste rep focus.',
            },
            interview: {
              q: 'Explain the handoff between Digital Marketing and Sales inside a CRM.',
              a: 'Marketing captures leads with original source tags and nurtures them via email until they hit MQL criteria. Sales receives automated notifications to follow up rapidly, qualifies them to SQL inside the deal pipeline, logs outcomes, and marks Closed Won/Lost so marketing can measure real revenue ROI.',
              ex: 'Closed-loop feedback stops the classic blame game ("bad leads" vs "slow follow-up").',
              rw: 'Agencies and SaaS employers love marketers who understand downstream pipeline conversion.',
              why: 'Marketing owns revenue impact, not just top-of-funnel form counts.',
            },
            faq: {
              q: 'Is HubSpot CRM really free for learning and small businesses?',
              a: 'Yes—HubSpot’s free forever CRM includes contacts, companies, deal boards, tasks, basic forms, and starter reporting dashboards, making it ideal for portfolio practice and small startups.',
              ex: 'You only need paid tiers when scaling advanced multi-branch workflow automation, custom roles, or massive marketing email volumes.',
              rw: 'Thousands of freelancers build their first client pipelines entirely on the free plan.',
              why: 'Zero cost removes friction for practicing real industry workflows.',
            },
          }),
          quickQuizIds: ['q-m9-4'],
        }),
      ],
    },
  ],
  assignments: [
    {
      id: 'a-m9-1',
      moduleId: 'mod-9',
      chapterId: 'm9-c2',
      title: 'Assignment 1: Marketing Report Spreadsheet & Dashboard',
      objective:
        'Transform 60+ daily multi-channel campaign rows into a clean, Pivot-powered monthly marketing reporting dashboard.',
      businessScenario:
        'You are the junior marketing analyst at "GreenLeaf Wellness." The founder wants a single-screen spreadsheet showing weekly performance across Google Ads, Meta Ads, Email, and Organic SEO—without scrolling through raw logs.',
      skillsToLearn: [
        'Multi-tab spreadsheet architecture (Raw, Clean, Pivot, Dashboard)',
        'Weighted KPI formulas (CTR, CPC, CPL, ROAS)',
        'Pivot Tables, Calculated Fields & Conditional Formatting',
        'Executive chart selection and insight storytelling',
      ],
      requiredTools: [
        { name: 'Google Sheets', cost: 'Free', url: 'https://sheets.google.com' },
        { name: 'Microsoft Excel', cost: 'Freemium' },
      ],
      requiredResources: [
        'Simulated 60-row multi-channel marketing dataset (Date, Channel, Campaign, Impressions, Clicks, Leads, Spend, Revenue)',
      ],
      stepByStepInstructions: [
        'Create a workbook named `M9_Marketing_Report_Dashboard` with 4 tabs: `Raw_Data`, `Clean_Data`, `Pivot_Engine`, and `Dashboard`.',
        'Populate 60+ campaign rows spanning at least 4 channels and 8 weeks.',
        'Build a Pivot Table in `Pivot_Engine` grouping by `Channel` and summing Impressions, Clicks, Leads, Spend, and Revenue.',
        'Add weighted Calculated Fields for CTR, CPC, CPL, and ROAS (never average row-level percentages).',
        'Apply conditional formatting (Green/Yellow/Red scale) to CPL and ROAS.',
        'On `Dashboard`, hide gridlines and place 5 KPI Scorecard tiles, 1 Column/Combo Chart (Spend vs Revenue), 1 Line Chart (Weekly Leads Trend), and 3 concise actionable takeaway bullets.',
      ],
      expectedOutput:
        'A polished 4-tab marketing reporting workbook with an executive-ready single-screen Dashboard tab.',
      exampleOutput:
        'Blended KPIs: Spend $12,400 | Leads 380 | Blended CPL $32.63 | Revenue $41,500 | ROAS 3.35x | Recommendation: Shift 15% budget from low-ROAS Display to Email & Search.',
      submissionRequirements: [
        'View-enabled Google Sheets link or `.xlsx` file upload.',
        'PDF/screenshot of the single-screen `Dashboard` tab.',
      ],
      evaluationCriteria: [
        'Accuracy of weighted formulas (`SUM/SUM`, zero `#DIV/0!` or `#N/A` errors).',
        'Clean Pivot Table setup with Calculated Fields.',
        'Visual clarity, descriptive titles, and cohesive formatting.',
        'Quality of the 3 strategic insights & recommendations.',
      ],
      evaluationChecklist: [
        'Raw_Data tab is untouched and separated from Clean_Data.',
        'Weighted CTR, CPL, and ROAS calculated correctly.',
        'At least 2 purposeful charts with clear insight titles.',
        'Conditional formatting highlights top/bottom performers.',
        '3 actionable recommendation bullets included.',
      ],
      commonMistakes: [
        'Averaging daily percentages instead of dividing totals.',
        'Using cluttered 3D pie charts instead of bar/line/combo charts.',
        'Leaving default sheet gridlines and unnamed chart titles on Dashboard.',
      ],
      estimatedHours: 0.75,
    },
    {
      id: 'a-m9-2',
      moduleId: 'mod-9',
      chapterId: 'm9-c1',
      title: 'Assignment 2: Fictional Customer Database (Cleaned & Segmented)',
      objective:
        'Clean, standardize, validate, and segment a messy fictional customer database using spreadsheet cleaning functions and lookup formulas.',
      businessScenario:
        'An online bookstore exported 50 customer records from three old forms. The list has duplicate emails, random CAPS, hidden spaces, inconsistent city/source labels, and missing tier tags.',
      skillsToLearn: [
        'Data cleaning with TRIM, LOWER, PROPER, and Remove Duplicates',
        'Data Validation dropdowns',
        'IF / SUMIF / COUNTIF segmentation',
        'VLOOKUP or XLOOKUP enrichment',
      ],
      requiredTools: [
        { name: 'Google Sheets', cost: 'Free', url: 'https://sheets.google.com' },
        { name: 'Microsoft Excel', cost: 'Freemium' },
      ],
      requiredResources: [
        '50-row fictional customer export (intentionally messy with duplicates and formatting errors)',
      ],
      stepByStepInstructions: [
        'Create columns: Customer_ID, Full Name, Email, City, Signup Date, Source, Total Orders, Lifetime Spend, Consent Status.',
        'Include 6 duplicate emails, 8 mixed-case/extra-space records, and inconsistent Source names ("ig", "Instagram ", "IG Ads").',
        'Clean all text in a `Clean_DB` tab using `=PROPER(TRIM())`, `=LOWER(TRIM())`, Find & Replace, and Remove Duplicates.',
        'Add a `Customer Tier` column using a nested `IF()` formula (`VIP` if Spend ≥ $300, `Repeat` if Orders ≥ 2, else `New`).',
        'Use `XLOOKUP` or `VLOOKUP` to pull a matching Reward Discount % from a separate `Tier_Rules` tab.',
        'Add dropdown Data Validation on `Source` and `Consent Status` (Opted-In / Unsubscribed).',
      ],
      expectedOutput:
        'A spotless, deduplicated, compliance-ready customer database ready for safe CRM/Mailchimp import.',
      exampleOutput:
        'Unique Customers: 44 | Opted-In: 41 | VIP Tier: 9 ($3,420 spend) | Repeat: 14 | New: 21',
      submissionRequirements: [
        'Shareable link or `.xlsx` workbook showing both messy `Raw_DB` and cleaned `Clean_DB`.',
        'Short 4-line note summarizing how many duplicates and formatting issues were fixed.',
      ],
      evaluationCriteria: [
        'Zero duplicate emails and zero leading/trailing spaces in `Clean_DB`.',
        'Working `IF`, `COUNTIF`, `SUMIF`, and `XLOOKUP`/`VLOOKUP` formulas.',
        'Proper date/currency formatting and active dropdown validations.',
      ],
      evaluationChecklist: [
        'Emails standardized to lowercase with no spaces.',
        'Duplicates removed and documented.',
        'Nested IF customer tier formula works across all rows.',
        'Lookup pulls reward tier cleanly with zero `#N/A` errors.',
        'Consent Status column accurately tagged for compliance.',
      ],
      commonMistakes: [
        'Forgetting to Paste Special > Values before deleting helper cleaning columns.',
        'Leaving uppercase/lowercase email duplicates undetected.',
        'Hardcoding customer tiers manually instead of using an `IF` formula.',
      ],
      estimatedHours: 0.5,
    },
    {
      id: 'a-m9-3',
      moduleId: 'mod-9',
      chapterId: 'm9-c1',
      title: 'Assignment 3: Dynamic Lead Tracking Sheet',
      objective:
        'Build an operational lead tracking spreadsheet that mirrors a lightweight CRM funnel using formulas, conditional formatting, and dropdown controls.',
      businessScenario:
        'A local digital coaching academy receives 20–30 inquiries weekly from Meta Ads, Google Ads, WhatsApp, and referrals. They need one organized Lead Tracker to prevent missed follow-ups.',
      skillsToLearn: [
        'Operational lead tracking schema',
        'Data Validation status dropdowns',
        'COUNTIF / SUMIF funnel summary cards',
        'Conditional formatting for overdue follow-ups',
      ],
      requiredTools: [
        { name: 'Google Sheets', cost: 'Free', url: 'https://sheets.google.com' },
      ],
      requiredResources: [
        '25–30 fictional inbound lead records with follow-up dates and estimated deal values',
      ],
      stepByStepInstructions: [
        'Create columns: Lead ID, Date Added, Name, Email/Phone, Lead Source, Lead Status, Assigned Owner, Next Follow-Up Date, Est. Value, Notes.',
        'Set Data Validation dropdowns for `Lead Source` and `Lead Status` (New, Contacted, Qualified, Proposal, Won, Lost).',
        'Apply Conditional Formatting to turn `Next Follow-Up Date` light red if overdue (`<TODAY()` and status is not Won/Lost) and turn `Won` rows soft green.',
        'Build a mini Funnel Summary box above the sheet using `COUNTA`, `COUNTIF`, and `SUMIF` showing Leads per Stage and Won Revenue.',
        'Freeze header rows and enable AutoFilter for quick sorting by Owner or Follow-Up Date.',
      ],
      expectedOutput:
        'An interactive, self-updating Lead Tracking Sheet with live overdue alerts and funnel totals.',
      exampleOutput:
        'Total Leads: 28 | Open: 19 | Overdue Follow-Ups: 3 (highlighted red) | Won: 6 ($4,800 revenue)',
      submissionRequirements: [
        'Shareable Google Sheets link (view access) with formula cells intact.',
      ],
      evaluationCriteria: [
        'Functional dropdowns and live conditional formatting.',
        'Accurate `COUNTA`, `COUNTIF`, and `SUMIF` KPI summary box.',
        'Clean, beginner-friendly usability with frozen headers.',
      ],
      evaluationChecklist: [
        'Dropdown validations active on Source and Status.',
        'Overdue follow-up alert rule configured correctly.',
        'Summary box dynamically updates when a row status changes.',
        'Every open lead has an Owner and Next Follow-Up Date.',
      ],
      commonMistakes: [
        'Applying overdue red highlighting to leads already marked Won or Lost.',
        'Omitting a Lead Owner column, leaving follow-up accountability unclear.',
      ],
      estimatedHours: 0.5,
    },
    {
      id: 'a-m9-4',
      moduleId: 'mod-9',
      chapterId: 'm9-c3',
      title: 'Assignment 4: High-Converting Email Newsletter',
      objective:
        'Design and write a mobile-friendly, compliant email newsletter with A/B subject lines, crisp preview text, PAS/AIDA copy, and one focused CTA.',
      businessScenario:
        'You manage email marketing for a sustainable activewear brand or SaaS tool. Draft this week’s educational-plus-promotional newsletter to delight subscribers and drive clicks.',
      skillsToLearn: [
        'Subject line & preview text optimization',
        'Newsletter copywriting structure',
        'Mobile-first visual hierarchy & single CTA design',
        'Compliance footer (physical address + unsubscribe)',
      ],
      requiredTools: [
        { name: 'Mailchimp', cost: 'Freemium', url: 'https://mailchimp.com' },
      ],
      requiredResources: [
        'Brand voice guide or simulated product story',
        'Optional royalty-free header image',
      ],
      requiresLiveAccountOrBudget:
        'Free Mailchimp account recommended for visual preview; if unavailable, submit a clean annotated wireframe + full copy document.',
      stepByStepInstructions: [
        'Define the Target Segment, Campaign Goal, and Sender Name/Email.',
        'Write 2 A/B test Subject Lines (35–50 characters each) plus distinct complementary Preview Text.',
        'Structure the body using 1 crisp headline, short scannable paragraphs (1–2 sentences each), 3 bulleted takeaways, and 1 unmistakable CTA button.',
        'Build the layout in Mailchimp’s drag-and-drop builder (text + image balance with ALT text) and preview both Desktop and Mobile views.',
        'Add a compliant footer containing physical address placeholder, permission reminder, and working unsubscribe merge tag (`*|UNSUB|*`).',
      ],
      expectedOutput:
        'A polished newsletter ready to test-send, complete with desktop/mobile preview screenshots.',
      exampleOutput:
        'Subject A: "3 stretch habits for desk workers" | Subject B: "Stiff shoulders? Try this 4-minute reset" | Preview: "Plus early access to our eco recovery mat." | Single CTA: "Watch the 4-Min Guide"',
      submissionRequirements: [
        'Desktop and Mobile screenshots of the Mailchimp draft (or clean wireframe doc).',
        'Copy sheet listing Sender Name, Subject A/B, Preview Text, Segment, and CTA URL.',
      ],
      evaluationCriteria: [
        'Compelling, non-clickbait subject lines under 50 chars.',
        'Clear readability on mobile (short paragraphs, live button).',
        'Single focused CTA aligned with campaign goal.',
        'Complete legal compliance footer.',
      ],
      evaluationChecklist: [
        'Two distinct A/B subject lines + complementary preview text.',
        'Clear mobile layout with high-contrast CTA button.',
        'Image ALT text included.',
        'Physical address + unsubscribe link present in footer.',
      ],
      commonMistakes: [
        'Writing a huge wall of text with 4 competing links.',
        'Sending an image-only poster email that renders blank when images are blocked.',
        'Leaving default "View this email in your browser" as preview text.',
      ],
      estimatedHours: 0.5,
    },
    {
      id: 'a-m9-5',
      moduleId: 'mod-9',
      chapterId: 'm9-c3',
      title: 'Assignment 5: 3-Part Welcome Email Sequence',
      objective:
        'Architect and write an automated 3-email Welcome Series triggered immediately after lead magnet opt-in.',
      businessScenario:
        'Visitors just downloaded your brand’s free Lead Magnet (e.g., checklist, mini-guide, or 10% coupon). Turn those fresh signups into engaged readers and first-time buyers automatically.',
      skillsToLearn: [
        'Lifecycle email automation mapping',
        'Lead magnet delivery & expectation setting',
        'PAS/AIDA nurture sequencing',
        'Segmentation tags & exit goals',
      ],
      requiredTools: [
        { name: 'Mailchimp', cost: 'Freemium', url: 'https://mailchimp.com' },
        { name: 'Google Sheets', cost: 'Free' },
      ],
      requiredResources: [
        'Lead magnet concept + brand offer details',
      ],
      stepByStepInstructions: [
        'Define the Opt-In Trigger, Subscriber Tag, Sequence Exit Goal (e.g., made a purchase / booked call), and Timing Delays (Immediate, Day 2, Day 5).',
        'Write **Email 1 (Immediate)**: Deliver the promised Lead Magnet prominently, welcome the reader, set email frequency expectations, and invite a 1-line reply (boosts deliverability!).',
        'Write **Email 2 (Day 2)**: Share a helpful quick-win lesson or relatable customer story using PAS copy + soft internal link.',
        'Write **Email 3 (Day 5)**: Address the top buyer objection, share social proof/testimonial, and present a clear starter offer or CTA.',
        'Include Subject Line, Preview Text, Body Copy, CTA, and Compliance Footer for all 3 emails.',
      ],
      expectedOutput:
        'A ready-to-automate 3-email Welcome Sequence blueprint plus visual flow diagram/table.',
      exampleOutput:
        'Trigger: Tag `free-checklist` added → Email 1 (0 min): Deliver PDF → Email 2 (+48h): Common mistake story → Email 3 (+120h): Case study + 14-day trial offer (Goal: Active Trial).',
      submissionRequirements: [
        'Structured Google Doc / Sheet blueprint containing Trigger, Flowchart summary, and complete copy for Emails 1–3.',
        'Optional Mailchimp email draft screenshots.',
      ],
      evaluationCriteria: [
        'Logical timing, clear trigger/exit rules, and cohesive narrative progression.',
        'Strong value-first balance before pitching in Email 3.',
        'Crisp, human copywriting tailored to a specific audience pain point.',
      ],
      evaluationChecklist: [
        'Lead magnet delivered immediately in Email 1.',
        'Day 0, Day 2, Day 5 delays clearly specified.',
        'Each email has unique Subject, Preview Text, and 1 clear CTA.',
        'Exit goal prevents pitching people who already converted.',
      ],
      commonMistakes: [
        'Aggressively hard-selling in Email 1 before delivering the freebie.',
        'Forgetting to define an exit/suppression condition for buyers.',
      ],
      estimatedHours: 0.75,
    },
    {
      id: 'a-m9-6',
      moduleId: 'mod-9',
      chapterId: 'm9-c3',
      title: 'Assignment 6: Email Campaign Performance Report',
      objective:
        'Analyze performance data from 5 email campaigns to calculate health metrics, diagnose underperformers, and recommend concrete optimizations.',
      businessScenario:
        'Your manager hands you raw send logs from last month’s 5 campaigns (Welcome, Weekly Tips #1, Weekly Tips #2, Flash Sale, Re-Engagement) and asks which worked, which failed, and why.',
      skillsToLearn: [
        'Email KPI formula calculation (Delivery, Open, CTR, CTOR, Bounce, Unsub, RPE)',
        'Deliverability & list-hygiene diagnostics',
        'A/B testing hypotheses & reporting recommendations',
      ],
      requiredTools: [
        { name: 'Google Sheets', cost: 'Free', url: 'https://sheets.google.com' },
        { name: 'Microsoft Excel', cost: 'Freemium' },
      ],
      requiredResources: [
        'Simulated 5-campaign raw dataset (Sent, Hard Bounces, Soft Bounces, Unique Opens, Unique Clicks, Unsubscribes, Spam Complaints, Revenue)',
      ],
      stepByStepInstructions: [
        'Enter 5 simulated email campaigns (totaling ~2,000–5,000 sends per campaign) into Google Sheets/Excel.',
        'Write exact formulas for Delivery Rate, Open Rate, CTR, CTOR, Bounce Rate, Unsubscribe Rate, Spam Complaint Rate, and Revenue Per Email (RPE).',
        'Apply Conditional Formatting to flag any Bounce Rate > 2%, Unsub Rate > 0.5%, or Spam Rate ≥ 0.1%.',
        'Create 1 comparison chart plotting CTR vs CTOR across the 5 campaigns.',
        'Write a short diagnostic memo identifying: Best Performing Email, Weakest Email (Subject problem vs Copy/Offer problem), and 3 concrete tests for next month (plus SPF/DKIM/DMARC verification checklist).',
      ],
      expectedOutput:
        'Formula-driven email metrics report with visual chart and sharp diagnostic recommendations.',
      exampleOutput:
        'Diagnosis: Flash Sale achieved 41% Open Rate but only 2.9% CTOR—subject line worked, yet generic discount offer missed segmented buyers. Next test: segment past purchasers separately with personalized bundle.',
      submissionRequirements: [
        'Google Sheets link or `.xlsx` workbook with calculated formulas, chart, and diagnostic memo.',
      ],
      evaluationCriteria: [
        '100% accurate formulas for all 8 email metrics.',
        'Correct separation of Open Rate (subject line) vs CTOR (body/offer) diagnoses.',
        'Clear deliverability/compliance risk awareness.',
      ],
      evaluationChecklist: [
        'All 8 email KPIs calculated with dynamic formulas.',
        'Conditional formatting highlights risky Bounce/Unsub/Spam thresholds.',
        'Chart accurately compares CTR and CTOR.',
        'Diagnostic memo recommends testable next steps.',
      ],
      commonMistakes: [
        'Calculating CTR by dividing by Emails Sent instead of Delivered Emails.',
        'Blaming the subject line when Open Rate is high and CTOR is low.',
      ],
      estimatedHours: 0.5,
    },
    {
      id: 'a-m9-7',
      moduleId: 'mod-9',
      chapterId: 'm9-c4',
      title: 'Final Assignment: CRM Pipeline & Email Campaign Package',
      objective:
        'Deliver a portfolio-ready, end-to-end operational marketing package combining a HubSpot CRM sales pipeline, a multi-channel marketing report dashboard, and an integrated email nurture campaign.',
      businessScenario:
        'A growing B2B SaaS or D2C service brand hired you to build their complete marketing-to-sales operating system: clean reporting in Sheets/Excel, lead nurturing via Mailchimp, and revenue tracking inside HubSpot CRM.',
      skillsToLearn: [
        'End-to-end marketing-to-sales attribution',
        'HubSpot CRM setup (Contacts, Companies, Deals, Tasks, Reports)',
        'Integrated Email Nurture & Lead Source tagging',
        'Executive portfolio presentation',
      ],
      requiredTools: [
        { name: 'HubSpot CRM', cost: 'Freemium', url: 'https://www.hubspot.com/products/crm' },
        { name: 'Mailchimp', cost: 'Freemium', url: 'https://mailchimp.com' },
        { name: 'Google Sheets', cost: 'Free', url: 'https://sheets.google.com' },
      ],
      requiredResources: [
        'Your completed workbook, dashboard, and email assets from Assignments 1–6',
        'Simulated 15-contact CRM dataset with deal values and lead sources',
      ],
      requiresLiveAccountOrBudget:
        'Free forever HubSpot CRM and Mailchimp accounts work completely with zero budget required.',
      stepByStepInstructions: [
        '**Part 1 — HubSpot CRM Pipeline**: Import 15 clean fictional contacts (with `Lead Source` and `Lifecycle Stage`), link them to Companies, and create 10 active Deals across all stages (`New Lead 10%` → `Closed Won 100%` / `Closed Lost 0%`).',
        '**Part 2 — Follow-Up System**: Log call/email notes on at least 5 deals, schedule dated follow-up Tasks for every open deal, and tag any Lost Deal with a `Closed Lost Reason`.',
        '**Part 3 — CRM Forecast & Source Report**: Build a reporting table (in HubSpot + Sheets) calculating Total Open Pipeline, Weighted Forecast (`SUMPRODUCT`), Win Rate, and Revenue by Lead Source.',
        '**Part 4 — Integrated Email Campaign**: Pair the pipeline with your Newsletter + 3-Email Welcome Sequence showing exactly how MQL tags and links move subscribers into the CRM pipeline.',
        '**Part 5 — Executive Portfolio Summary**: Assemble all links and screenshots into a crisp 1-page overview explaining objectives, tools, metrics, and business outcomes.',
      ],
      expectedOutput:
        'A cohesive, job-ready capstone package proving you can manage data, reporting, email campaigns, and CRM pipelines end to end.',
      exampleOutput:
        '15 CRM Contacts | 10 Deals ($38,500 total open | $18,400 weighted forecast | 2 Closed Won = $9,500) | 100% deals have follow-up tasks | Connected 3-email nurture flow & Monthly Reporting Dashboard.',
      submissionRequirements: [
        'HubSpot CRM Board View & Reporting Dashboard screenshots.',
        'Shareable Google Sheets workbook containing Clean Data, Dashboard, and Weighted Forecast.',
        'Mailchimp draft previews / sequence copy doc.',
        '1-page portfolio summary explaining your system and key insights.',
      ],
      evaluationCriteria: [
        'Complete integration between Lead Source tracking, Email nurture, and CRM Deals.',
        'Zero orphan open deals (every active deal has a scheduled next task).',
        'Accurate Weighted Forecast, Win Rate, and channel ROI math.',
        'Executive-ready presentation suitable for a real hiring portfolio.',
      ],
      evaluationChecklist: [
        '15+ clean contacts with consistent Lead Source & Lifecycle Stage.',
        '10 deals distributed logically across defined pipeline stages.',
        'Weighted Forecast calculated accurately with stage probabilities.',
        'Follow-up tasks and notes logged on open deals.',
        'Email newsletter & welcome sequence tied clearly into MQL handoff.',
        'Added to Portfolio Vault with project summary and outcomes.',
      ],
      commonMistakes: [
        'Treating the spreadsheet, email campaign, and CRM as disconnected tasks with mismatched sources/brand names.',
        'Forgetting to add scheduled follow-up tasks on active open deals.',
        'Presenting raw screenshots without explaining business impact or weighted forecasts.',
      ],
      isFinalDeliverable: true,
      estimatedHours: 1,
    },
  ],
  examQuestionIds: ['q-m9-1', 'q-m9-2', 'q-m9-3', 'q-m9-4'],
};
