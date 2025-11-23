import styled from 'styled-components';

export const ChartContainer = styled.div`
  width: 100%;
  height: 100%;
  min-height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  box-sizing: border-box;
  position: relative;
`;

export const ChartTitle = styled.h3`
  margin: 0 0 16px 0;
  font-size: 18px;
  font-weight: 600;
  color: ${(props) => props.theme?.text || '#2C3E50'};
  text-align: center;
`;

export const ChartWrapper = styled.div`
  width: 100%;
  height: 100%;
  position: relative;
`;

export const NoDataMessage = styled.div`
  text-align: center;
  color: ${(props) => props.theme?.textSecondary || '#7F8C8D'};
  font-size: 16px;
  padding: 40px 20px;
`;
