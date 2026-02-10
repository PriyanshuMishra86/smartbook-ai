# Contributing to SmartBook AI

Thank you for your interest in contributing to SmartBook AI! We welcome contributions from developers of all skill levels. This document provides guidelines and instructions for contributing to the project.

## 🎯 Types of Contributions

We appreciate contributions in the following areas:

- **Bug Reports** - Report issues and bugs you've found
- **Feature Requests** - Suggest new features or enhancements
- **Code Improvements** - Submit code improvements and optimizations
- **Documentation** - Improve or expand documentation
- **Testing** - Add tests or help test new features
- **UI/UX Enhancements** - Improve the user interface or experience

## 🚀 Getting Started

### 1. Fork the Repository

Click the **Fork** button on GitHub to create your own copy of the repository.

```bash
git clone https://github.com/YOUR-USERNAME/smartbook-ai.git
cd smartbook-ai
```

### 2. Create a Feature Branch

Create a new branch for your feature or bug fix:

```bash
git checkout -b feature/your-feature-name
# or
git checkout -b bugfix/your-bug-fix-name
```

### 3. Set Up Development Environment

```bash
# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

### 4. Make Your Changes

- Write clean, readable code
- Follow PEP 8 style guide for Python
- Add comments for complex logic
- Test your changes thoroughly

### 5. Commit Your Changes

```bash
git add .
git commit -m "Add: Brief description of changes"
# or
git commit -m "Fix: Brief description of bug fix"
# or
git commit -m "Docs: Brief description of documentation updates"
```

**Commit Message Conventions:**
- `Add:` for new features
- `Fix:` for bug fixes
- `Docs:` for documentation updates
- `Refactor:` for code refactoring
- `Test:` for testing updates
- `Style:` for code style changes

### 6. Push to Your Fork

```bash
git push origin feature/your-feature-name
```

### 7. Create a Pull Request

Go to GitHub and click **"New Pull Request"**. 

**PR Requirements:**
- Clear title describing the changes
- Detailed description of what was changed and why
- Reference any related issues (use `#issue-number`)
- Screenshots for UI changes (if applicable)

## 📋 Coding Standards

### Python Code

```python
# Use clear variable names
user_input = input()  # Good
ui = input()          # Bad

# Write functions with docstrings
def search_answer(question):
    """
    Search the PDF for answers matching the question.
    
    Args:
        question (str): User's question
        
    Returns:
        tuple: (answer_text, page_number)
    """
    pass

# Use meaningful comments
# Check if word appears in content
if word in content:
    pass
```

### HTML/CSS/JavaScript

- Use semantic HTML5 elements
- Follow CSS naming conventions (kebab-case)
- Use meaningful variable and function names in JavaScript
- Ensure responsive design for all screen sizes

## 🧪 Testing

Before submitting a PR:

1. Test your changes locally
2. Verify the application runs without errors
3. Test on different browsers if UI changes
4. Check that existing features still work

```bash
# Run the application
python app.py

# Visit different pages and test functionality
```

## 🐛 Reporting Bugs

When reporting bugs, please include:

1. **Description** - Clear explanation of the bug
2. **Steps to Reproduce** - Exact steps to trigger the bug
3. **Expected Behavior** - What should happen
4. **Actual Behavior** - What actually happens
5. **Environment** - Python version, OS, etc.
6. **Screenshots** - If applicable

**Example:**
```
Title: Search returns incorrect results

Description: When searching for "network", the system returns results from "working" pages.

Steps to Reproduce:
1. Add a PDF with chapters on "networks" and "working"
2. Search for "network"
3. Check results

Expected: Only pages about networks
Actual: Pages about both networks and working appear

Environment: Python 3.9, Windows 10
```

## 💡 Feature Requests

Provide:

1. **Use Case** - Why is this feature needed?
2. **Description** - How should it work?
3. **Example** - Usage example
4. **Additional Context** - Any other relevant information

**Example:**
```
Title: Add ability to upload PDF through web interface

Use Case: Users shouldn't need to manually replace book.pdf file

Description: Add file upload form on the home page that allows users to upload their own PDF

Example: User clicks "Upload PDF" button, selects file from their computer, system processes it

This would make the application more user-friendly.
```

## 📚 Documentation

Help improve documentation by:

- Fixing typos or grammatical errors
- Clarifying confusing sections
- Adding examples
- Improving formatting
- Translating to other languages

## 🔍 Code Review Process

1. Maintainers will review your PR
2. Feedback and change requests may be provided
3. Make requested changes in the same branch
4. Push updated commits
5. Once approved, PR will be merged

## 💬 Community Guidelines

- Be respectful and professional
- Provide constructive feedback
- Help other community members
- Share knowledge and experiences
- Report inappropriate behavior

## ❓ Questions?

If you have questions:

1. Check existing issues and discussions
2. Open a new issue with the "question" label
3. Join our community discussions
4. Create a discussion post

## 🎉 Recognition

Contributors will be recognized in:

- Project README (Contributors section)
- Release notes
- GitHub contributors page

## 📝 License

By contributing to SmartBook AI, you agree that your contributions will be licensed under the MIT License.

## 🙏 Thank You

Thank you for contributing to SmartBook AI! Your efforts help make this project better for everyone.

---

**Happy Contributing! 🚀**
