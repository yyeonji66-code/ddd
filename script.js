// 음식 데이터베이스
const foodCategories = [
    {
        name: '한식',
        icon: '🍚',
        foods: ['김치찌개', '된장찌개', '비빔밥', '불고기', '삼겹살', '갈비탕', '냉면', '떡볶이', '순두부찌개', '제육볶음', '김치볶음밥', '냉삼']
    },
    {
        name: '중식',
        icon: '🥢',
        foods: ['짜장면', '짬뽕', '탕수육', '양장피', '마파두부', '볶음밥', '깐풍기', '유산슬', '사천짜장', '양꼬치', '마라탕', '꿔바로우']
    },
    {
        name: '일식',
        icon: '🍣',
        foods: ['초밥', '라멘', '우동', '돈부리', '규카츠', '오니기리', '가츠동', '돈까스', '연어덮밥', '텐동', '야끼소바', '타코야키']
    },
    {
        name: '양식',
        icon: '🍝',
        foods: ['파스타', '피자', '스테이크', '햄버거', '샐러드', '리조또', '샌드위치', '오믈렛', '그라탕', '크림리소토', '빠에야', '퀘사디아']
    },
    {
        name: '분식',
        icon: '🍢',
        foods: ['떡볶이', '라면', '순대', '어묵', '김밥', '튀김', '핫도그', '만두', '호떡', '붕어빵', '계란빵', '군만두']
    },
    {
        name: '치킨/패스트푸드',
        icon: '🍗',
        foods: ['양념치킨', '후라이드치킨', '버거', '피자', '타코', '샐러드', '치킨마요', '치킨버거', '핫도그', '나초', '치즈스틱']
    },
    {
        name: '디저트',
        icon: '🍰',
        foods: ['아이스크림', '케이크', '도넛', '와플', '빙수', '커피', '차', '주스', '마카롱', '브라우니', '타르트', '티라미수']
    },
    {
        name: '기타',
        icon: '🌮',
        foods: ['타코', '부리토', '케밥', '샤워마', '팟타이', '똠얌꿍', '치킨카레', '비빔냉면', '물냉면', '비빔면']
    }
];

let selectedFood = null;
let selectedCategory = null;

// 페이지 로드 시 카테고리 목록 표시
function displayCategories() {
    const grid = document.getElementById('categoriesGrid');
    grid.innerHTML = '';
    
    foodCategories.forEach(category => {
        const card = document.createElement('div');
        card.className = 'category-card';
        
        const title = document.createElement('div');
        title.className = 'category-title';
        title.innerHTML = `<span>${category.icon}</span><span>${category.name}</span>`;
        
        const foodList = document.createElement('div');
        foodList.className = 'food-list';
        
        category.foods.forEach(food => {
            const foodItem = document.createElement('div');
            foodItem.className = 'food-item';
            foodItem.textContent = food;
            foodItem.dataset.category = category.name;
            foodItem.dataset.food = food;
            foodList.appendChild(foodItem);
        });
        
        card.appendChild(title);
        card.appendChild(foodList);
        grid.appendChild(card);
    });
}

// 음식 추천 함수
function recommendFood() {
    // 모든 카테고리에서 랜덤으로 선택
    const allFoods = [];
    foodCategories.forEach(category => {
        category.foods.forEach(food => {
            allFoods.push({
                name: food,
                category: category.name,
                icon: category.icon
            });
        });
    });
    
    // 랜덤 선택
    const randomIndex = Math.floor(Math.random() * allFoods.length);
    const selected = allFoods[randomIndex];
    
    selectedFood = selected.name;
    selectedCategory = selected.category;
    
    // 결과 표시
    displayResult(selected);
    
    // 선택된 음식 하이라이트
    highlightSelectedFood();
    
    // 버튼 텍스트 변경
    const btn = document.getElementById('recommendBtn');
    btn.innerHTML = '<span>다시 추천받기</span>';
}

// 결과 표시
function displayResult(foodData) {
    const resultCard = document.getElementById('resultCard');
    const categoryTag = document.getElementById('categoryTag');
    const foodName = document.getElementById('foodName');
    
    const category = foodCategories.find(cat => cat.name === foodData.category);
    
    categoryTag.textContent = foodData.category;
    foodName.textContent = foodData.name;
    foodName.className = 'food-name';
    
    // 카테고리 아이콘 설정
    resultCard.querySelector('.result-icon').textContent = category.icon;
    
    // 애니메이션 효과
    resultCard.classList.add('recommended');
    setTimeout(() => {
        resultCard.classList.remove('recommended');
    }, 500);
}

// 선택된 음식 하이라이트
function highlightSelectedFood() {
    // 기존 하이라이트 제거
    document.querySelectorAll('.food-item').forEach(item => {
        item.classList.remove('selected');
    });
    
    // 새로운 선택 항목 하이라이트
    const selectedItems = document.querySelectorAll(
        `.food-item[data-category="${selectedCategory}"][data-food="${selectedFood}"]`
    );
    
    selectedItems.forEach(item => {
        item.classList.add('selected');
        
        // 스크롤해서 보이도록
        item.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
}

// 초기화
document.addEventListener('DOMContentLoaded', () => {
    displayCategories();
    
    const recommendBtn = document.getElementById('recommendBtn');
    recommendBtn.addEventListener('click', recommendFood);
});
