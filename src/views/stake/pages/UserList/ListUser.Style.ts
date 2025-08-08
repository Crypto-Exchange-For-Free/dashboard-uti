import styled from 'styled-components';

const ListUserStyle = styled.div`
  .top-bar{
    .ant-picker-range{
      width: 37%;
    }
    span{
      margin-right: 10px;
      font-weight: 700;
    }
    .ant-radio-button-wrapper{
      margin-right: 10px;
    }
  }
  .ant-table-cell {
    ul li {
      border-bottom: 1px solid #64748b;
      min-height: 45px;
      display: flex;
      align-items: center;
    }
  }
  ul li:last-child {
    border: none;
  }
`;

export default ListUserStyle;
