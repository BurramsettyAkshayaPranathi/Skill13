@echo off
setlocal
set JAVA_HOME=C:\Progra~1\Java\jdk-17
set PATH=%JAVA_HOME%\bin;%PATH%
pushd d:\FSADSKILL\SKILL13-main\frontend
call npm run build
if errorlevel 1 exit /b %errorlevel%
popd
if exist d:\FSADSKILL\SKILL13-main\backend\src\main\resources\static rmdir /s /q d:\FSADSKILL\SKILL13-main\backend\src\main\resources\static
xcopy /e /i /y d:\FSADSKILL\SKILL13-main\frontend\dist d:\FSADSKILL\SKILL13-main\backend\src\main\resources\static >nul
if errorlevel 1 exit /b %errorlevel%
pushd d:\FSADSKILL\SKILL13-main\backend
d:\FSADSKILL\SKILL13-main\tools\apache-maven-3.9.9\bin\mvn.cmd clean package -DskipTests
set BUILD_EXIT=%errorlevel%
popd
exit /b %BUILD_EXIT%
