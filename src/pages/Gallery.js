import React from 'react';
import { Container, Row, Col, Image } from 'react-bootstrap';

// Имена файлов для группы 6-10 лет.
// Файлы должны находиться в папке: /public/gallery_images/group_6_10
const imageFiles_6_10 = [
  '8.jpg', '9.jpg', '10.jpg', '11.jpg', '12.jpg', '13.jpg', '14.jpg', '15.jpg', '16.jpg', '17.jpg', '18.jpg', '19.jpg', 
  'eva-turtles-drawings.jpg', 'summer-plein-air-vantaa.jpg', 'черепашка.png', 'toccademar-fortress-watercolor.jpg'
];

// Имена файлов для группы 10-14 лет.
// Файлы должны находиться в папке: /public/gallery_images/group_10_14
const imageFiles_10_14 = [
  '1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg', '6.jpg', '7.jpg'
];

// Создаем полные пути к изображениям
const images_6_10 = imageFiles_6_10.map(file => `/gallery_images/group_6_10/${file}`);
const images_10_14 = imageFiles_10_14.map(file => `/gallery_images/group_10_14/${file}`);


function Gallery() {
  return (
    <Container className="mt-4">
      <h1>Галерея работ</h1>
      <p>Здесь выставлены лучшие работы учеников, разделенные по возрастным группам.</p>
      
      <hr />
      <h2 className="mb-4">Группа 6-10 лет</h2>
      <Row>
        {images_6_10.length > 0 ? (
          images_6_10.map((img, index) => (
            <Col key={index} xs={12} sm={6} md={4} lg={3} className="mb-4">
              <Image src={img} thumbnail />
            </Col>
          ))
        ) : (
          <Col><p>В этой группе пока нет работ. Чтобы добавить работы, просто поместите файлы изображений в папку `public/gallery_images/group_6_10`.</p></Col>
        )}
      </Row>

      <hr />
      <h2 className="mb-4">Группа 10-14 лет</h2>
      <Row>
        {images_10_14.length > 0 ? (
          images_10_14.map((img, index) => (
            <Col key={index} xs={12} sm={6} md={4} lg={3} className="mb-4">
              <Image src={img} thumbnail />
            </Col>
          ))
        ) : (
          <Col><p>В этой группе пока нет работ. Чтобы добавить работы, просто поместите файлы изображений в папку `public/gallery_images/group_10_14`.</p></Col>
        )}
      </Row>

    </Container>
  );
}

export default Gallery;
