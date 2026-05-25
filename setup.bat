@echo off
echo Creating virtual environment...
python -m venv venv

echo Activating virtual environment...
call .\venv\Scripts\activate

echo Upgrading pip...
python -m pip install --upgrade pip

echo Installing dependencies from requirements.txt...
pip install -r ..\requirements.txt

echo.
echo Setup Complete! 
echo Your virtual environment is ready and libraries are installed.
echo To start developing, make sure to select the 'venv' interpreter in VS Code.
pause
