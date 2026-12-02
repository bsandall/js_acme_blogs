function createElemWithText(HTMLElem = "p", textContent = "", className = null) {
    const outElement = document.createElement(HTMLElem);
    outElement.textContent = textContent;
    if (className != null) {
        outElement.className = className;
    }
    return outElement;
}


function createSelectOptions(usersJSON) {
    if (usersJSON == null) {
        return undefined;
    }
    else {
        const optionsArray = [];

        usersJSON.forEach(user => {
            const option = document.createElement("option");
            option.value = user.id;
            option.textContent = user.name;
            optionsArray.push(option);
        });

        return optionsArray;
    }
}

function toggleCommentSection(postId) {
    if (postId == null) {
        return undefined;
    }
    else {
        const section = document.querySelector(`section[data-post-id="${postId}"]`);
        if (section != null) {
            section.classList.toggle("hide");
            return section;
        }
        else {
            return null;
        }


    }
}

function toggleCommentButton(postId) {
    if (postId == null) {
        return undefined;
    }
    else {
        const button = document.querySelector(`button[data-post-id="${postId}"]`);
        if (button != null) {
            if (button.textContent == "Show Comments") {
                button.textContent = "Hide Comments";
            } else {
                button.textContent = "Show Comments";
            }
            return button;
        }
        else {
            return null;
        }
    }
}

function deleteChildElements(parentElement) {
    if (parentElement == undefined) {
        return undefined;
    } else if (parentElement instanceof HTMLElement) {
        while (parentElement.lastElementChild) {
            parentElement.removeChild(parentElement.lastElementChild);
        }
        return parentElement;
    } else {
        return undefined;
    }
}


function addButtonListeners() {
    const buttonNodes = document.querySelectorAll('main button');
    buttonNodes.forEach((button) => {
        if (button.dataset.postId != undefined) {
            button.addEventListener("click", function (e) { toggleComments(e, button.dataset.postId) }, false);
        }
    })
    return buttonNodes;
}


function removeButtonListeners() {
    const buttonNodes = document.querySelectorAll('main button');
    buttonNodes.forEach((button) => {
        if (button.dataset.postId != "") {
            button.removeEventListener("click", function (e) { toggleComments(e, button.dataset.postId) }, false);
        }
    })
    return buttonNodes;
}

function createComments(comments) {
    const commentSection = document.createDocumentFragment();

    if (comments == undefined) {
        return undefined;
    }

    comments.forEach((comment) => {
        const articleElment = document.createElement('article');

        const commentHeader = document.createElement('h3');
        commentHeader.textContent = comment.name;
        const commentBody = document.createElement('p');
        commentBody.textContent = comment.body;
        const commentFrom = document.createElement('p');
        commentFrom.textContent = `From: ${comment.email}`;

        articleElment.append(commentHeader);
        articleElment.append(commentBody);
        articleElment.append(commentFrom);

        commentSection.append(articleElment);
    })

    return commentSection;
}

function populateSelectMenu(users) {
    if (users == undefined) {
        return undefined;
    }

    const selectionMenu = document.querySelector('#selectMenu');

    const optionsArray = createSelectOptions(users);

    optionsArray.forEach((option) => {
        selectionMenu.append(option);
    })

    return selectionMenu;
}

async function getUsers() {
    try {
        const usersResponse = await fetch("https://jsonplaceholder.typicode.com/users");

        const usersResponseJSON = await usersResponse.json()

        return await usersResponseJSON;
    } catch (error) {
        console.log(error);
    }
}

async function getUserPosts(userID) {
    if (userID == undefined) {
        return undefined;
    }

    try {
        const postsResponse = await fetch(`https://jsonplaceholder.typicode.com//posts?userId=${userID}`);

        const postsResponseJSON = await postsResponse.json()

        return await postsResponseJSON;
    } catch (error) {
        console.log(error);
    }
}

async function getUser(userID) {
    if (userID == undefined) {
        return undefined;
    }

    try {
        const userResponse = await fetch(`https://jsonplaceholder.typicode.com//users?id=${userID}`);

        const userResponseJSON = await userResponse.json()

        return await userResponseJSON[0];
    } catch (error) {
        console.log(error);
    }
}

async function getPostComments(postID) {
    if (postID == undefined) {
        return undefined;
    }

    try {
        const postResponse = await fetch(`https://jsonplaceholder.typicode.com//comments?postId=${postID}`);

        const postResponseJSON = await postResponse.json()

        return await postResponseJSON;
    } catch (error) {
        console.log(error);
    }
}

async function displayComments(postID) {
    if (postID == undefined) {
        return undefined;
    }

    const section = document.createElement("section");

    section.dataset.postId = postID;

    section.classList.add("comments", "hide");

    const comments = await getPostComments(postID);
    const fragment = createComments(comments);

    section.append(fragment);

    return section;
}

async function createPosts(postsJSON) {
    if (postsJSON == undefined) {
        return undefined;
    }

    const fragment = document.createDocumentFragment();

    for (const post of postsJSON) {
        const article = document.createElement("article");

        const title = document.createElement("h2");
        title.textContent = post.title;

        const body = document.createElement("p");
        body.textContent = post.body;

        const postID = document.createElement("p");
        postID.textContent = `Post ID: ${post.id}`;

        const author = await getUser(post.userId);

        const postAuthor = document.createElement("p");
        postAuthor.textContent = `Author: ${author.name} with ${author.company.name}`;

        const postAuthorCatchPhrase = document.createElement("p");
        postAuthorCatchPhrase.textContent = author.company.catchPhrase;

        const showComments = document.createElement("button");
        showComments.textContent = "Show Comments"
        showComments.dataset.postId = post.id;

        article.append(title);
        article.append(body);
        article.append(postID);
        article.append(postAuthor);
        article.append(postAuthorCatchPhrase);
        article.append(showComments);

        const section = await displayComments(post.id);
        article.append(section);

        fragment.append(article);
    }

    return fragment;
}

async function displayPosts(posts) {
    const mainElement = document.querySelector('main');

    if (posts == undefined) {
        const element = createElemWithText("p", "Select an Employee to display their posts.", "default-text");
        mainElement.append(element);
        return element;
    } else {
        const element = await createPosts(posts);
        mainElement.append(element);
        return element;
    }
}

function toggleComments(event, postId) {
    if (event == undefined) {
        return undefined;
    }
    if (postId == undefined) {
        return undefined;
    }

    event.target.listener = true;
    const section = toggleCommentSection(postId);
    const button = toggleCommentButton(postId);

    return [section, button];
}

async function refreshPosts(posts) {
    if (posts == undefined) {
        return undefined;
    }

    const removeButtons = removeButtonListeners();
    const main = deleteChildElements(document.querySelector("main"));
    const fragment = await displayPosts(posts);
    const addButtons = addButtonListeners();

    return [removeButtons, main, fragment, addButtons];
}

async function selectMenuChangeEventHandler(e) {
    if (e == undefined) {
        return undefined;
    }

    const selectionMenu = document.querySelector('#selectMenu');
    selectionMenu.disabled = true;

    const userId = e.target.value;

    const posts = await getUserPosts(userId);
    const refreshPostsArray = await refreshPosts(posts);

    selectionMenu.disabled = false;

    return [userId, posts, refreshPostsArray];
}

async function initPage() {
    const users = await getUsers();
    const select = populateSelectMenu(users);
    return [users, select];
}

function initApp() {
    initPage();
    const selectionMenu = document.querySelector('#selectMenu');

    selectionMenu.addEventListener("change", function (e) { selectMenuChangeEventHandler(e) }, false);
}

document.addEventListener("DOMContentLoaded", initApp());

