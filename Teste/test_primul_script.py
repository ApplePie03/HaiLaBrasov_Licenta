from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys

def test_primul_script(driver):
    driver.get("https://the-internet.herokuapp.com/iframe")
    iframe_id = driver.find_element(By.ID, "mce_0_ifr")
    driver.switch_to.frame(iframe_id)
    iframe_field = driver.find_element(By.ID, "tinymce")
    iframe_field.send_keys(Keys.CONTROL, "a")
    iframe_field.send_keys(Keys.BACKSPACE)
    iframe_field.send_keys("Am invatat Selenium!")
    
    text_real = driver.execute_script("return arguments[0].innerText;", iframe_field)
    assert "Am invatat Selenium!" in text_real
    
    driver.switch_to.default_content()
    
    assert driver.find_element(By.CSS_SELECTOR, ".example h3").text == "An iFrame containing"
    print("Testul a trecut cu succes")
