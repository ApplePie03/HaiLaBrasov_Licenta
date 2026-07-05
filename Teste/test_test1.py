import time
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys

def test_test1(driver):
    assert "Wikipedia" in driver.title

    search_bar = driver.find_element(By.ID, "searchInput")
    search_bar.send_keys("Testare software")
    search_bar.send_keys(Keys.ENTER)

    assert "Testare" in driver.title

    time.sleep(5)

    driver.quit()