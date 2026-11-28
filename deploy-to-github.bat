@echo off
echo ========================================================
echo Deploying Portfolio to GitHub: BudampatiMeenakshiPortfolio
echo ========================================================

git remote remove origin 2>nul
git remote add origin https://github.com/BudampatiMeenakshi/BudampatiMeenakshiPortfolio.git
git branch -M main
git push -u origin main

echo.
echo If the push succeeded, your site will be live in 1-2 minutes at:
echo https://budampatimeenakshi.github.io/BudampatiMeenakshiPortfolio/
pause
