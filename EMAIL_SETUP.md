# 邮件发送配置指南

联系表单已经完成，现在需要配置 EmailJS 服务来发送邮件。

## 方式一：使用 EmailJS（推荐）

### 1. 注册 EmailJS 账户

访问 [EmailJS 官网](https://www.emailjs.com/) 并注册免费账户（每月可发送 200 封邮件）。

### 2. 添加邮件服务

1. 登录后，进入 **Email Services**
2. 点击 **Add New Service**
3. 选择邮件提供商（推荐 Gmail）
4. 连接你的 Gmail 账户（datacrepe.info@gmail.com）
5. 记下生成的 **Service ID**

### 3. 创建邮件模板

1. 进入 **Email Templates**
2. 点击 **Create New Template**
3. 使用以下模板内容：

**Subject（主题）:**
```
DataCurate 新諮詢 - {{from_name}}
```

**Content（内容）:**
```
收到來自網站的新諮詢：

需求類型：{{need}}
公司名稱：{{company}}
聯絡人：{{from_name}}
Email：{{from_email}}
電話：{{phone}}

專案簡述：
{{message}}

---
此郵件由 DataCurate 官網自動發送
```

4. 在 **To Email** 填入：`datacrepe.info@gmail.com`
5. 记下 **Template ID**

### 4. 获取 Public Key

1. 进入 **Account** > **General**
2. 找到 **Public Key**
3. 复制此 Key

### 5. 更新代码

在 `src/App.jsx` 的 `handleSubmit` 函数中，替换以下三个值：

```javascript
service_id: "YOUR_SERVICE_ID",      // 替换为你的 Service ID
template_id: "YOUR_TEMPLATE_ID",    // 替换为你的 Template ID  
user_id: "YOUR_PUBLIC_KEY",         // 替换为你的 Public Key
```

---

## 方式二：使用 Formspree（更简单）

如果觉得 EmailJS 配置复杂，可以使用 Formspree：

### 1. 注册 Formspree

访问 [Formspree 官网](https://formspree.io/) 并注册免费账户。

### 2. 创建表单

1. 创建新表单
2. 设置接收邮箱为 `datacrepe.info@gmail.com`
3. 复制表单的 **Endpoint URL**（类似：`https://formspree.io/f/xxxxxx`）

### 3. 修改代码

将 `src/App.jsx` 中的 `handleSubmit` 函数改为：

```javascript
const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  setError("");

  try {
    const response = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        需求: selectedNeed,
        公司名稱: formData.company,
        聯絡人: formData.name,
        Email: formData.email,
        電話: formData.phone,
        專案簡述: formData.message,
      }),
    });

    if (response.ok) {
      setSuccess(true);
      setFormData({ company: "", name: "", email: "", phone: "", message: "" });
      setTimeout(() => {
        setSuccess(false);
        setStep(0);
      }, 3000);
    } else {
      throw new Error("發送失敗");
    }
  } catch (err) {
    setError("發送失敗，請稍後再試或直接聯繫我們");
  } finally {
    setLoading(false);
  }
};
```

---

## 方式三：使用 Web3Forms（完全免费，无限制）

### 1. 获取 Access Key

访问 [Web3Forms 官网](https://web3forms.com/)，输入 `datacrepe.info@gmail.com` 获取免费 Access Key。

### 2. 修改代码

```javascript
const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  setError("");

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        access_key: "YOUR_ACCESS_KEY",  // 替换为你的 Access Key
        subject: `DataCurate 新諮詢 - ${formData.name}`,
        from_name: formData.name,
        email: formData.email,
        message: `
需求類型：${selectedNeed}
公司名稱：${formData.company}
聯絡人：${formData.name}
Email：${formData.email}
電話：${formData.phone}

專案簡述：
${formData.message}
        `.trim(),
      }),
    });

    const result = await response.json();
    if (result.success) {
      setSuccess(true);
      setFormData({ company: "", name: "", email: "", phone: "", message: "" });
      setTimeout(() => {
        setSuccess(false);
        setStep(0);
      }, 3000);
    } else {
      throw new Error("發送失敗");
    }
  } catch (err) {
    setError("發送失敗，請稍後再試或直接聯繫我們");
  } finally {
    setLoading(false);
  }
};
```

---

## 测试

配置完成后：

1. 运行 `npm run dev`
2. 在浏览器中打开网站
3. 滚动到联系表单
4. 填写测试信息并提交
5. 检查 datacrepe.info@gmail.com 是否收到邮件

---

## 注意事项

- EmailJS 免费版每月 200 封邮件
- Formspree 免费版每月 50 封邮件
- Web3Forms 完全免费无限制（推荐！）
- 确保填写正确的邮箱地址
- 邮件可能会进入垃圾邮件文件夹，请检查

## 推荐方案

**如果追求简单快速**：使用 **Web3Forms**（5 分钟完成配置）
**如果需要更多自定义**：使用 **EmailJS**（可自定义模板样式）
