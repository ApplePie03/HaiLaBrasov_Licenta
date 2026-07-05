from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC


def test_test7(driver):
    wait = WebDriverWait(driver, 5)
    driver.get("https://the-internet.herokuapp.com/windows")
    pagina_start = driver.current_window_handle
    driver.find_element(By.CSS_SELECTOR, ".example a").click()
    driver.switch_to.window(driver.window_handles[1])
    pagina_secundara = driver.window_handles[1]

    assert driver.find_element(By.CSS_SELECTOR, "h3").text == "New Window"

    driver.switch_to.window(pagina_start)

    assert driver.find_element(By.CSS_SELECTOR, ".example h3").text == "Opening a new window"

    driver.switch_to.window(pagina_secundara)
    driver.close()
