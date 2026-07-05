from selenium.webdriver.common.by import By

def test_test6(driver):
    driver.get("https://the-internet.herokuapp.com/windows")
    fereastra_principala = driver.current_window_handle
    link = driver.find_element(By.CSS_SELECTOR, ".example a")
    link.click()
    driver.switch_to.window(driver.window_handles[1])

    assert driver.title == "New Window"

    driver.close()
    driver.switch_to.window(driver.window_handles[0])

    assert driver.title == "The Internet"
