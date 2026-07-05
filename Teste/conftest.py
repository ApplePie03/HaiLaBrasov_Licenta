import pytest
from selenium import webdriver

options = webdriver.ChromeOptions()
options.add_experimental_option("prefs", {"profile.password_manager_leak_detection": False})


@pytest.fixture
def driver():
    driver = webdriver.Chrome(options=options)
    driver.implicitly_wait(5)
    driver.maximize_window()
    
    yield driver
    
    driver.quit()